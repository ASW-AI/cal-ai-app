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
 * @param {string} userId - User's Firebase UID
 * @returns {Promise<string>} - Document ID
 */
async function saveLog(data, userId) {
  const db = getDb();
  const id = generateId();
  const logEntry = {
    id,
    userId: userId || 'anonymous',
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
      console.log(`📝 Log saved to Firestore: ${id} [user: ${userId}]`);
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
 * Get food logs, optionally filtered by date and userId
 * @param {string} [date] - Optional date filter (YYYY-MM-DD)
 * @param {string} [userId] - User's Firebase UID
 * @returns {Promise<Array>}
 */
async function getLogs(date = null, userId = null) {
  const db = getDb();
  let logs = [];

  if (db) {
    try {
      let query = db.collection(COLLECTION_NAME);

      // Filter by user
      if (userId) {
        query = query.where('userId', '==', userId);
      }

      if (date) {
        query = query.where('date', '==', date);
      }

      query = query.orderBy('createdAt', 'desc');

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
      logs = getMemoryLogs(date, userId);
    }
  } else {
    logs = getMemoryLogs(date, userId);
  }

  return logs;
}

/**
 * Get daily summary for a specific date and user
 * @param {string} [date] - Date in YYYY-MM-DD format (defaults to today IST)
 * @param {string} [userId] - User's Firebase UID
 * @returns {Promise<Object>}
 */
async function getDailySummary(date = null, userId = null) {
  const targetDate = date || formatDateIST();
  const logs = await getLogs(targetDate, userId);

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
function getMemoryLogs(date = null, userId = null) {
  let logs = [...memoryStore].reverse();
  if (userId) {
    logs = logs.filter(log => log.userId === userId);
  }
  if (date) {
    logs = logs.filter(log => log.date === date);
  }
  return logs.slice(0, 100);
}

module.exports = { saveLog, getLogs, getDailySummary };
