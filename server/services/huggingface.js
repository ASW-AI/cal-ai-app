// ──────────────────────────────────────────────
// Hugging Face Inference Service
// ──────────────────────────────────────────────
const { HfInference } = require('@huggingface/inference');

// Primary model — Google ViT (robust, well-maintained)
const PRIMARY_MODEL = 'google/vit-base-patch16-224';
// Fallback model — food-specific
const FALLBACK_MODEL = 'nateraw/food';

let hf = null;

function getClient() {
  if (!hf) {
    const token = process.env.HF_ACCESS_TOKEN;
    if (!token) {
      console.warn('⚠️  HF_ACCESS_TOKEN not set — AI classification disabled');
      return null;
    }
    hf = new HfInference(token);
  }
  return hf;
}

/**
 * Classify a food image using Hugging Face Inference API
 * @param {Buffer} imageBuffer - Image file buffer
 * @returns {Promise<{label: string, score: number, allResults: Array}>}
 */
async function classifyImage(imageBuffer) {
  const client = getClient();
  if (!client) {
    throw new Error('Hugging Face client not initialized — missing API token');
  }

  // Try primary model first
  try {
    const results = await client.imageClassification({
      data: imageBuffer,
      model: PRIMARY_MODEL,
    });

    if (results && results.length > 0) {
      console.log(`🤖 Primary model (${PRIMARY_MODEL}):`, results.slice(0, 3).map(r => `${r.label} (${(r.score * 100).toFixed(1)}%)`).join(', '));
      return {
        label: cleanLabel(results[0].label),
        score: results[0].score,
        allResults: results.slice(0, 5).map(r => ({
          label: cleanLabel(r.label),
          score: r.score,
        })),
        model: PRIMARY_MODEL,
      };
    }
  } catch (primaryError) {
    console.warn(`⚠️  Primary model failed: ${primaryError.message}`);
  }

  // Try fallback model
  try {
    const results = await client.imageClassification({
      data: imageBuffer,
      model: FALLBACK_MODEL,
    });

    if (results && results.length > 0) {
      console.log(`🤖 Fallback model (${FALLBACK_MODEL}):`, results.slice(0, 3).map(r => `${r.label} (${(r.score * 100).toFixed(1)}%)`).join(', '));
      return {
        label: cleanLabel(results[0].label),
        score: results[0].score,
        allResults: results.slice(0, 5).map(r => ({
          label: cleanLabel(r.label),
          score: r.score,
        })),
        model: FALLBACK_MODEL,
      };
    }
  } catch (fallbackError) {
    console.warn(`⚠️  Fallback model also failed: ${fallbackError.message}`);
  }

  throw new Error('Both models failed to classify the image');
}

/**
 * Clean up model output labels
 * e.g. "chicken_curry" → "Chicken Curry"
 */
function cleanLabel(label) {
  if (!label) return 'Unknown';
  return label
    .replace(/_/g, ' ')
    .replace(/, /g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
    .trim();
}

module.exports = { classifyImage, cleanLabel };
