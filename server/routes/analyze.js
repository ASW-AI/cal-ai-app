// ──────────────────────────────────────────────
// POST /api/analyze — Food Image Analysis
// ──────────────────────────────────────────────
const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { classifyImage } = require('../services/huggingface');
const { lookupNutrition } = require('../services/nutrition');
const { saveLog } = require('../services/firestore');
const { successResponse, errorResponse } = require('../utils/helpers');

/**
 * POST /api/analyze
 * Accept a food image and return nutritional analysis
 *
 * Body: multipart/form-data
 *   - image: File (JPEG, PNG, WebP — max 10MB)
 *
 * Response: { success, data: { food, confidence, nutrition, serving, source, id, timestamp } }
 */
router.post('/', upload.single('image'), async (req, res) => {
  try {
    // Validate file
    if (!req.file) {
      return res.status(400).json(errorResponse('No image file provided. Send a file with field name "image".', 400));
    }

    console.log(`📸 Received image: ${req.file.originalname} (${(req.file.size / 1024).toFixed(1)} KB)`);

    let aiResult = null;
    let source = 'fallback';

    // Step 1: Try AI classification
    try {
      aiResult = await classifyImage(req.file.buffer);
      source = 'ai';
      console.log(`✅ AI detected: "${aiResult.label}" (${(aiResult.score * 100).toFixed(1)}% confidence)`);
    } catch (aiError) {
      console.warn(`⚠️  AI classification failed: ${aiError.message}`);
      console.log('🔄 Using fallback nutrition estimation...');
    }

    // Step 2: Look up nutrition data
    const label = aiResult ? aiResult.label : null;
    const nutritionResult = lookupNutrition(label);

    // Step 3: Build response
    const analysisData = {
      food: nutritionResult.food,
      confidence: aiResult ? Math.round(aiResult.score * 100) / 100 : 0,
      nutrition: nutritionResult.nutrition,
      serving: nutritionResult.serving,
      category: nutritionResult.category,
      source: nutritionResult.matched ? source : 'fallback',
      model: aiResult ? aiResult.model : null,
      aiSuggestions: aiResult ? aiResult.allResults : [],
    };

    // Step 4: Save to Firestore
    const savedLog = await saveLog(analysisData);

    // Step 5: Return response
    return res.status(200).json(successResponse({
      ...analysisData,
      id: savedLog.id,
      timestamp: savedLog.timestamp,
    }, 'Food analyzed successfully'));

  } catch (error) {
    console.error('❌ Analysis error:', error);
    return res.status(500).json(errorResponse('Failed to analyze food image. Please try again.', 500));
  }
});

// Handle multer errors
router.use((error, req, res, next) => {
  if (error instanceof require('multer').MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json(errorResponse('File too large. Maximum size is 10MB.', 413));
    }
    return res.status(400).json(errorResponse(`Upload error: ${error.message}`, 400));
  }
  if (error.message && error.message.includes('Invalid file type')) {
    return res.status(400).json(errorResponse(error.message, 400));
  }
  next(error);
});

module.exports = router;
