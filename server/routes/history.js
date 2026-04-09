// ──────────────────────────────────────────────
// GET /api/history — Food Log History
// ──────────────────────────────────────────────
const express = require('express');
const router = express.Router();
const { getLogs, getDailySummary } = require('../services/firestore');
const { successResponse, errorResponse, formatDateIST } = require('../utils/helpers');

/**
 * GET /api/history
 * Returns past food logs with optional date filter
 *
 * Query params:
 *   - date: YYYY-MM-DD (optional, defaults to today in IST)
 *   - all: "true" to get all logs (no date filter)
 *
 * Response: { success, data: { logs: [...], dailySummary: {...}, date } }
 */
router.get('/', async (req, res) => {
  try {
    const { date, all } = req.query;

    let filterDate = null;

    if (all === 'true') {
      // No date filter — return all logs
      filterDate = null;
    } else if (date) {
      // Validate date format
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json(errorResponse('Invalid date format. Use YYYY-MM-DD.', 400));
      }
      filterDate = date;
    } else {
      // Default to today (IST)
      filterDate = formatDateIST();
    }

    const logs = await getLogs(filterDate);
    const dailySummary = filterDate
      ? await getDailySummary(filterDate)
      : calculateSummary(logs);

    return res.status(200).json(successResponse({
      logs,
      dailySummary,
      date: filterDate || 'all',
      count: logs.length,
    }, `Retrieved ${logs.length} log(s)`));

  } catch (error) {
    console.error('❌ History error:', error);
    return res.status(500).json(errorResponse('Failed to retrieve food history.', 500));
  }
});

/**
 * Calculate summary for a set of logs
 */
function calculateSummary(logs) {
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

  summary.totalCalories = Math.round(summary.totalCalories);
  summary.totalProtein = Math.round(summary.totalProtein * 10) / 10;
  summary.totalCarbs = Math.round(summary.totalCarbs * 10) / 10;
  summary.totalFat = Math.round(summary.totalFat * 10) / 10;

  return summary;
}

module.exports = router;
