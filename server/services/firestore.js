// ──────────────────────────────────────────────
// Firestore Data Access Layer
// ──────────────────────────────────────────────
const { getDb } = require('../config/firebase');
const { formatDateIST, generateId } = require('../utils/helpers');

const COLLECTION_NAME = 'food_logs';

// In-memory fallback store when Firestore is unavailable
let memoryStore = [];

/**
 * Save a food analysis log to Firestore
 * @param {Object} data - Food analysis result
 * @returns {Promise<string>} - Document ID
 */
async function saveLog(data) {
  const db = getDb();
  const id = generateId();
  const logEntry = {
    id,
    food: data.food,
    confidence: data.confidence || 0,
    nutrition: data.nutrition,
    serving: data.serving,
    category: data.category || 'Unknown',
    source: data.source || 'fallback',
    model: data.model || null,
    date: formatDateIST(),
    timestamp: new Date().toISOString(),
    createdAt: new Date(),
  };

  if (db) {
    try {
      await db.collection(COLLECTION_NAME).doc(id).set(logEntry);
      console.log(`📝 Log saved to Firestore: ${id}`);
    } catch (error) {
      console.error('❌ Firestore write failed:', error.message);
      memoryStore.push(logEntry);
      console.log(`📝 Log saved to memory: ${id}`);
    }
  } else {
    memoryStore.push(logEntry);
    console.log(`📝 Log saved to memory (no Firestore): ${id}`);
  }

  return { id, ...logEntry };
}

/**
 * Get food logs, optionally filtered by date
 * @param {string} [date] - Optional date filter (YYYY-MM-DD)
 * @returns {Promise<Array>}
 */
async function getLogs(date = null) {
  const db = getDb();
  let logs = [];

  if (db) {
    try {
      let query = db.collection(COLLECTION_NAME).orderBy('createdAt', 'desc');

      if (date) {
        query = query.where('date', '==', date);
      }

      const snapshot = await query.limit(100).get();
      snapshot.forEach(doc => {
        const data = doc.data();
        logs.push({
          id: doc.id,
          food: data.food,
          nutrition: data.nutrition,
          serving: data.serving,
          category: data.category,
          source: data.source,
          confidence: data.confidence,
          date: data.date,
          timestamp: data.timestamp,
        });
      });
    } catch (error) {
      console.error('❌ Firestore read failed:', error.message);
      logs = getMemoryLogs(date);
    }
  } else {
    logs = getMemoryLogs(date);
  }

  return logs;
}

/**
 * Get daily summary for a specific date
 * @param {string} [date] - Date in YYYY-MM-DD format (defaults to today IST)
 * @returns {Promise<Object>}
 */
async function getDailySummary(date = null) {
  const targetDate = date || formatDateIST();
  const logs = await getLogs(targetDate);

  const summary = {
    totalCalories: 0,
    totalProtein: 0,
    totalCarbs: 0,
    totalFat: 0,
  };

  logs.forEach(log => {
    if (log.nutrition) {
      summary.totalCalories += log.nutrition.calories || 0;
      summary.totalProtein += log.nutrition.protein || 0;
      summary.totalCarbs += log.nutrition.carbs || 0;
      summary.totalFat += log.nutrition.fat || 0;
    }
  });

  // Round values
  summary.totalCalories = Math.round(summary.totalCalories);
  summary.totalProtein = Math.round(summary.totalProtein * 10) / 10;
  summary.totalCarbs = Math.round(summary.totalCarbs * 10) / 10;
  summary.totalFat = Math.round(summary.totalFat * 10) / 10;

  return summary;
}

/**
 * Read from in-memory store (fallback)
 */
function getMemoryLogs(date = null) {
  let logs = [...memoryStore].reverse();
  if (date) {
    logs = logs.filter(log => log.date === date);
  }
  return logs.slice(0, 100);
}

module.exports = { saveLog, getLogs, getDailySummary };
