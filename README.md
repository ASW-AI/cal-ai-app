# 🍛 Indian Cal-AI — Smart Calorie Tracker

> AI-powered calorie tracking app optimized for Indian foods. Upload a food image and get instant nutrition breakdown — calories, protein, carbs, and fat.

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![Express](https://img.shields.io/badge/Express-4.x-blue)
![Firebase](https://img.shields.io/badge/Firebase-Firestore-yellow)
![HuggingFace](https://img.shields.io/badge/AI-HuggingFace-orange)

---

## ✨ Features

- **📸 Image Upload** — Drag & drop or click to upload food photos
- **🤖 AI Detection** — Uses Google ViT model via Hugging Face for food recognition
- **🇮🇳 Indian Food Database** — 100+ curated Indian dishes with accurate nutrition data
- **🔄 Smart Fallback** — If AI fails, the system estimates nutrition from its database
- **📊 Daily Tracking** — View daily calorie & macro summary
- **📋 History Logs** — Browse past food entries by date
- **🌙 Dark Mode UI** — Premium glassmorphic dark theme

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** ≥ 18
- **Firebase** project with Firestore enabled
- **Hugging Face** API token (free)

### 1. Clone & Install

```bash
cd Indian-Cal-Ai
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:

```env
PORT=3000
HF_ACCESS_TOKEN=hf_your_token_here
FIREBASE_SERVICE_ACCOUNT=./firebase-service-account.json
```

### 3. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use existing)
3. Navigate to **Build → Firestore Database** → Create database
4. Go to **Project Settings → Service Accounts**
5. Click **"Generate new private key"** → Download the JSON file
6. Save it as `firebase-service-account.json` in the project root

### 4. Hugging Face Token

1. Sign up at [huggingface.co](https://huggingface.co)
2. Go to **Settings → Access Tokens**
3. Create a new token with **Read** access
4. Copy into your `.env` file

### 5. Run

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Open **http://localhost:3000** 🎉

---

## 📡 API Reference

### `POST /api/analyze`

Upload a food image for AI-powered nutrition analysis.

**Request:**
```
Content-Type: multipart/form-data
Body: image (file) — JPEG, PNG, or WebP, max 10MB
```

**Response (200):**
```json
{
  "success": true,
  "message": "Food analyzed successfully",
  "data": {
    "food": "Chicken Biryani",
    "confidence": 0.87,
    "nutrition": {
      "calories": 490,
      "protein": 28,
      "carbs": 52,
      "fat": 18
    },
    "serving": "1 plate (250g)",
    "category": "Rice",
    "source": "ai",
    "model": "google/vit-base-patch16-224",
    "aiSuggestions": [
      { "label": "Chicken Biryani", "score": 0.87 },
      { "label": "Fried Rice", "score": 0.08 }
    ],
    "id": "m1abc2xyz",
    "timestamp": "2026-04-09T12:00:00.000Z"
  },
  "timestamp": "2026-04-09T12:00:00.000Z"
}
```

---

### `GET /api/history`

Retrieve past food logs with optional date filtering.

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| `date` | `YYYY-MM-DD` | Filter by specific date (defaults to today IST) |
| `all` | `true` | Return all logs (no date filter) |

**Response (200):**
```json
{
  "success": true,
  "message": "Retrieved 3 log(s)",
  "data": {
    "logs": [
      {
        "id": "m1abc2xyz",
        "food": "Chicken Biryani",
        "nutrition": { "calories": 490, "protein": 28, "carbs": 52, "fat": 18 },
        "serving": "1 plate (250g)",
        "category": "Rice",
        "source": "ai",
        "confidence": 0.87,
        "date": "2026-04-09",
        "timestamp": "2026-04-09T12:00:00.000Z"
      }
    ],
    "dailySummary": {
      "totalCalories": 490,
      "totalProtein": 28,
      "totalCarbs": 52,
      "totalFat": 18
    },
    "date": "2026-04-09",
    "count": 1
  }
}
```

---

### `GET /api/health`

Health check endpoint.

```json
{
  "success": true,
  "message": "Indian Cal-AI is running 🇮🇳",
  "version": "1.0.0",
  "timestamp": "2026-04-09T12:00:00.000Z"
}
```

---

## 🗄️ Firestore Schema

**Collection: `food_logs`**

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identifier |
| `food` | string | Detected food name |
| `confidence` | number | AI confidence (0-1) |
| `nutrition` | map | `{ calories, protein, carbs, fat }` |
| `serving` | string | Serving size |
| `category` | string | Food category |
| `source` | string | `"ai"` or `"fallback"` |
| `model` | string | AI model used |
| `date` | string | Date (YYYY-MM-DD, IST) |
| `timestamp` | string | ISO timestamp |
| `createdAt` | timestamp | Firestore server timestamp |

---

## 🍛 Supported Indian Foods (100+)

| Category | Examples |
|----------|----------|
| **Breads** | Roti, Naan, Paratha, Poori, Bhatura, Kulcha, Thepla |
| **Rice** | Plain, Biryani, Pulao, Jeera, Lemon, Curd, Khichdi |
| **Dal & Lentils** | Dal Tadka, Dal Makhani, Rajma, Chole, Sambar, Rasam |
| **Paneer** | Butter Masala, Tikka, Palak Paneer, Shahi Paneer |
| **Non-Veg** | Butter Chicken, Tandoori, Fish Curry, Mutton Rogan Josh |
| **South Indian** | Dosa, Idli, Vada, Uttapam, Appam, Upma, Pongal |
| **Snacks** | Samosa, Pakora, Vada Pav, Pav Bhaji, Chaat, Momos |
| **Sweets** | Gulab Jamun, Rasgulla, Jalebi, Ladoo, Kheer, Halwa |
| **Beverages** | Chai, Lassi, Chaas, Thandai, Nimbu Pani |

---

## 📁 Project Structure

```
Indian-Cal-Ai/
├── server/
│   ├── index.js                  # Express entry point
│   ├── config/firebase.js        # Firebase init
│   ├── routes/
│   │   ├── analyze.js            # POST /api/analyze
│   │   └── history.js            # GET /api/history
│   ├── services/
│   │   ├── huggingface.js        # AI classification
│   │   ├── nutrition.js          # Indian food DB
│   │   └── firestore.js          # Data access
│   ├── middleware/upload.js      # Multer config
│   └── utils/helpers.js          # Utilities
├── public/
│   ├── index.html                # Frontend SPA
│   ├── css/styles.css            # Premium dark theme
│   └── js/app.js                 # Frontend logic
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## 🛡️ Production Notes

- **Rate Limits**: HuggingFace free tier ~30 req/min. The fallback DB ensures the app works even when the API is unavailable.
- **Security**: Uses Helmet.js for security headers. Never commit `.env` or service account keys.
- **Graceful Degradation**: App works without Firebase (in-memory store) and without AI (nutrition database fallback).
- **IST Timezone**: All dates are in Indian Standard Time.

---

## 📄 License

MIT
