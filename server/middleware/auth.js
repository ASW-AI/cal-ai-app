// ──────────────────────────────────────────────
// Auth Middleware — Verify Firebase ID Tokens
// ──────────────────────────────────────────────
const admin = require('firebase-admin');

/**
 * Middleware to verify Firebase Authentication tokens.
 * Attaches decoded user info to req.user.
 * Returns 401 if token is missing or invalid.
 */
async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required. Please sign in.',
      code: 401,
    });
  }

  const idToken = authHeader.split('Bearer ')[1];

  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email || null,
      name: decodedToken.name || decodedToken.email || 'User',
      picture: decodedToken.picture || null,
    };
    next();
  } catch (error) {
    console.error('🔒 Auth error:', error.message);
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token. Please sign in again.',
      code: 401,
    });
  }
}

module.exports = { requireAuth };
