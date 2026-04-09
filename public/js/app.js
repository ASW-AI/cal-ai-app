// ──────────────────────────────────────────────
// Indian Cal-AI — Frontend Application Logic
// ──────────────────────────────────────────────
(function () {
  'use strict';

  // ──────── DOM REFERENCES ──────────
  const fileInput = document.getElementById('file-input');
  const uploadZone = document.getElementById('upload-zone');
  const uploadDefault = document.getElementById('upload-default');
  const uploadPreview = document.getElementById('upload-preview');
  const previewImage = document.getElementById('preview-image');
  const uploadBtn = document.getElementById('upload-btn');
  const changeBtn = document.getElementById('change-btn');
  const analyzeBtn = document.getElementById('analyze-btn');
  const resultSection = document.getElementById('results-section');
  const historyList = document.getElementById('history-list');
  const historyEmpty = document.getElementById('history-empty');
  const historyDate = document.getElementById('history-date');
  const loadAllBtn = document.getElementById('load-all-btn');
  const toastContainer = document.getElementById('toast-container');

  // Result elements
  const resultFood = document.getElementById('result-food');
  const resultCategory = document.getElementById('result-category');
  const resultSource = document.getElementById('result-source');
  const resultServing = document.getElementById('result-serving');
  const resultCalories = document.getElementById('result-calories');
  const resultProtein = document.getElementById('result-protein');
  const resultCarbs = document.getElementById('result-carbs');
  const resultFat = document.getElementById('result-fat');
  const confidenceValue = document.getElementById('confidence-value');
  const confidenceRingFill = document.getElementById('confidence-ring-fill');
  const aiSuggestionsContainer = document.getElementById('ai-suggestions');
  const aiSuggestionsList = document.getElementById('ai-suggestions-list');

  // Summary elements
  const summaryDate = document.getElementById('summary-date');
  const summaryCalories = document.getElementById('summary-calories');
  const summaryProtein = document.getElementById('summary-protein');
  const summaryCarbs = document.getElementById('summary-carbs');
  const summaryFat = document.getElementById('summary-fat');

  // Status
  const statusDot = document.querySelector('.status-dot');
  const statusText = document.querySelector('.status-text');

  // State
  let selectedFile = null;
  let isAnalyzing = false;

  // ──────── INITIALIZATION ──────────
  function init() {
    checkServerHealth();
    setupEventListeners();
    setupDateInput();
    setInterval(checkServerHealth, 30000);

    // Initialize Auth — load history only after auth
    CalAIAuth.init((isLoggedIn, user) => {
      if (isLoggedIn) {
        showToast(`Welcome, ${user.displayName || user.email}! 🍛`, 'success');
        loadHistory();
      }
    });
  }

  // ──────── AUTH HEADER HELPER ──────────
  function getAuthHeaders() {
    const token = CalAIAuth.getToken();
    const headers = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  // ──────── SERVER HEALTH CHECK ──────────
  async function checkServerHealth() {
    try {
      const res = await fetch('/api/health');
      if (res.ok) {
        statusDot.classList.add('online');
        statusDot.classList.remove('offline');
        statusText.textContent = 'Online';
      } else {
        throw new Error('Server error');
      }
    } catch {
      statusDot.classList.add('offline');
      statusDot.classList.remove('online');
      statusText.textContent = 'Offline';
    }
  }

  // ──────── EVENT LISTENERS ──────────
  function setupEventListeners() {
    // File input
    uploadBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      fileInput.click();
    });

    uploadZone.addEventListener('click', () => {
      if (!selectedFile) fileInput.click();
    });

    fileInput.addEventListener('change', handleFileSelect);

    // Change image
    changeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      resetUpload();
      fileInput.click();
    });

    // Drag and drop
    uploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      uploadZone.classList.add('dragover');
    });

    uploadZone.addEventListener('dragleave', () => {
      uploadZone.classList.remove('dragover');
    });

    uploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      uploadZone.classList.remove('dragover');
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        handleFile(files[0]);
      }
    });

    // Analyze
    analyzeBtn.addEventListener('click', analyzeFood);

    // History
    historyDate.addEventListener('change', () => loadHistory(historyDate.value));
    loadAllBtn.addEventListener('click', () => {
      historyDate.value = '';
      loadHistory(null, true);
    });

    // Nav links
    document.getElementById('nav-upload').addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('upload-section').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('nav-history').addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('history-section').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ──────── DATE INPUT SETUP ──────────
  function setupDateInput() {
    const today = new Date();
    const offset = 5.5 * 60 * 60 * 1000; // IST offset
    const ist = new Date(today.getTime() + offset);
    const dateStr = ist.toISOString().split('T')[0];
    historyDate.value = dateStr;
    summaryDate.textContent = formatDisplayDate(dateStr);
  }

  // ──────── FILE HANDLING ──────────
  function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) handleFile(file);
  }

  function handleFile(file) {
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      showToast('Please select a JPEG, PNG, or WebP image.', 'error');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      showToast('Image must be under 10MB.', 'error');
      return;
    }

    selectedFile = file;

    const reader = new FileReader();
    reader.onload = (e) => {
      previewImage.src = e.target.result;
      uploadDefault.hidden = true;
      uploadPreview.hidden = false;
      analyzeBtn.disabled = false;
    };
    reader.readAsDataURL(file);

    showToast(`Image loaded: ${file.name}`, 'info');
  }

  function resetUpload() {
    selectedFile = null;
    fileInput.value = '';
    uploadDefault.hidden = false;
    uploadPreview.hidden = true;
    analyzeBtn.disabled = true;
  }

  // ──────── ANALYZE FOOD ──────────
  async function analyzeFood() {
    if (!selectedFile || isAnalyzing) return;

    if (!CalAIAuth.isAuthenticated()) {
      showToast('Please sign in first.', 'error');
      return;
    }

    isAnalyzing = true;
    const btnText = analyzeBtn.querySelector('.btn__text');
    const btnIcon = analyzeBtn.querySelector('.btn__icon');
    const btnLoader = analyzeBtn.querySelector('.btn__loader');

    // Show loading
    btnText.hidden = true;
    btnIcon.hidden = true;
    btnLoader.hidden = false;
    analyzeBtn.disabled = true;

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);

      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: formData,
      });

      const data = await res.json();

      if (res.status === 401) {
        showToast('Session expired. Please sign in again.', 'error');
        return;
      }

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Analysis failed');
      }

      displayResults(data.data);
      showToast(`🍛 Detected: ${data.data.food}`, 'success');
      loadHistory();

    } catch (error) {
      console.error('Analysis error:', error);
      showToast(error.message || 'Failed to analyze image. Please try again.', 'error');
    } finally {
      isAnalyzing = false;
      btnText.hidden = false;
      btnIcon.hidden = false;
      btnLoader.hidden = true;
      analyzeBtn.disabled = false;
    }
  }

  // ──────── DISPLAY RESULTS ──────────
  function displayResults(data) {
    resultSection.hidden = false;
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });

    resultFood.textContent = data.food;
    resultCategory.textContent = data.category || 'Food';
    resultServing.textContent = data.serving;

    resultSource.textContent = data.source === 'ai' ? '🤖 AI' : '📊 Database';
    resultSource.className = `badge ${data.source === 'ai' ? 'badge--ai' : 'badge--fallback'}`;

    const confidence = Math.round((data.confidence || 0) * 100);
    confidenceValue.textContent = `${confidence}%`;
    confidenceRingFill.setAttribute('stroke-dasharray', `${confidence}, 100`);
    confidenceRingFill.style.stroke = confidence > 70 ? '#22c55e' : confidence > 40 ? '#f59e0b' : '#ef4444';

    animateCounter(resultCalories, data.nutrition.calories);
    animateCounter(resultProtein, data.nutrition.protein);
    animateCounter(resultCarbs, data.nutrition.carbs);
    animateCounter(resultFat, data.nutrition.fat);

    if (data.aiSuggestions && data.aiSuggestions.length > 1) {
      aiSuggestionsContainer.hidden = false;
      aiSuggestionsList.innerHTML = data.aiSuggestions
        .slice(1, 4)
        .map(s => `<span class="ai-suggestion-tag">${s.label} (${Math.round(s.score * 100)}%)</span>`)
        .join('');
    } else {
      aiSuggestionsContainer.hidden = true;
    }
  }

  // ──────── ANIMATED COUNTER ──────────
  function animateCounter(el, target) {
    const duration = 800;
    const start = parseInt(el.textContent) || 0;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * eased);
      el.textContent = current;
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  // ──────── FOOD CATEGORY EMOJI ──────────
  function getCategoryEmoji(category) {
    const emojis = {
      'Bread': '🫓', 'Rice': '🍚', 'Dal': '🥘', 'Curry': '🍛',
      'Non-Veg': '🍗', 'South Indian': '🥞', 'Snack': '🥟',
      'Sweet': '🍮', 'Beverage': '🍵', 'Breakfast': '🥣',
      'Starter': '🧆', 'Unknown': '🍽️',
    };
    return emojis[category] || '🍽️';
  }

  // ──────── LOAD HISTORY ──────────
  async function loadHistory(date = null, all = false) {
    if (!CalAIAuth.isAuthenticated()) return;

    try {
      let url = '/api/history';
      const params = new URLSearchParams();

      if (all) {
        params.set('all', 'true');
      } else if (date) {
        params.set('date', date);
      }

      if (params.toString()) url += `?${params.toString()}`;

      const res = await fetch(url, { headers: getAuthHeaders() });
      const data = await res.json();

      if (res.status === 401) return;
      if (!data.success) throw new Error(data.message);

      renderHistory(data.data.logs);
      updateSummary(data.data.dailySummary);

      if (date) {
        summaryDate.textContent = formatDisplayDate(date);
      } else if (all) {
        summaryDate.textContent = 'All Time';
      }

    } catch (error) {
      console.error('History error:', error);
    }
  }

  // ──────── RENDER HISTORY LIST ──────────
  function renderHistory(logs) {
    if (!logs || logs.length === 0) {
      historyList.innerHTML = '';
      historyList.appendChild(historyEmpty);
      historyEmpty.hidden = false;
      return;
    }

    historyEmpty.hidden = true;
    historyList.innerHTML = logs.map((log, i) => `
      <div class="history-item" style="animation-delay: ${i * 50}ms">
        <div class="history-item__icon">${getCategoryEmoji(log.category)}</div>
        <div class="history-item__info">
          <div class="history-item__food">${escapeHtml(log.food)}</div>
          <div class="history-item__time">${formatTime(log.timestamp)} • ${log.serving || ''}</div>
        </div>
        <div class="history-item__macros">
          <div class="history-item__macro history-item__macro--cal">
            <div class="history-item__macro-value">${log.nutrition?.calories || 0}</div>
            <div class="history-item__macro-label">Cal</div>
          </div>
          <div class="history-item__macro history-item__macro--pro">
            <div class="history-item__macro-value">${log.nutrition?.protein || 0}g</div>
            <div class="history-item__macro-label">Pro</div>
          </div>
          <div class="history-item__macro history-item__macro--carb">
            <div class="history-item__macro-value">${log.nutrition?.carbs || 0}g</div>
            <div class="history-item__macro-label">Carb</div>
          </div>
          <div class="history-item__macro history-item__macro--fat">
            <div class="history-item__macro-value">${log.nutrition?.fat || 0}g</div>
            <div class="history-item__macro-label">Fat</div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ──────── UPDATE SUMMARY ──────────
  function updateSummary(summary) {
    if (!summary) return;
    animateCounter(summaryCalories, summary.totalCalories);
    summaryProtein.textContent = `${summary.totalProtein}g`;
    summaryCarbs.textContent = `${summary.totalCarbs}g`;
    summaryFat.textContent = `${summary.totalFat}g`;
  }

  // ──────── TOAST NOTIFICATIONS ──────────
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('toast--out');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // ──────── HELPERS ──────────
  function formatTime(isoString) {
    if (!isoString) return '';
    try {
      const d = new Date(isoString);
      return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
    } catch { return ''; }
  }

  function formatDisplayDate(dateStr) {
    try {
      const d = new Date(dateStr + 'T00:00:00');
      return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    } catch { return dateStr; }
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ──────── START ──────────
  document.addEventListener('DOMContentLoaded', init);
})();
