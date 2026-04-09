// ──────────────────────────────────────────────
// Shared Utility Functions
// ──────────────────────────────────────────────

/**
 * Build a standardized success response
 */
function successResponse(data, message = 'Success') {
  return {
    success: true,
    message,
    data,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Build a standardized error response
 */
function errorResponse(message, statusCode = 500) {
  return {
    success: false,
    message,
    error: {
      code: statusCode,
      details: message,
    },
    timestamp: new Date().toISOString(),
  };
}

/**
 * Format date to YYYY-MM-DD (IST)
 */
function formatDateIST(date = new Date()) {
  const d = new Date(date);
  // Convert to IST (UTC+5:30)
  const istOffset = 5.5 * 60 * 60 * 1000;
  const istDate = new Date(d.getTime() + istOffset);
  return istDate.toISOString().split('T')[0];
}

/**
 * Generate a simple unique ID
 */
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

/**
 * Clamp a number between min and max
 */
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

module.exports = {
  successResponse,
  errorResponse,
  formatDateIST,
  generateId,
  clamp,
};
