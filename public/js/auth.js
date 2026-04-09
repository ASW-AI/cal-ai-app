// ──────────────────────────────────────────────
// Indian Cal-AI — Authentication Module
// ──────────────────────────────────────────────
const CalAIAuth = (function () {
  'use strict';

  let currentUser = null;
  let idToken = null;
  let onAuthChangeCallback = null;

  // ──────── DOM REFERENCES ──────────
  const authModal = () => document.getElementById('auth-modal');
  const authOverlay = () => document.getElementById('auth-overlay');
  const loginForm = () => document.getElementById('login-form');
  const signupForm = () => document.getElementById('signup-form');
  const resetForm = () => document.getElementById('reset-form');
  const loginTab = () => document.getElementById('login-tab');
  const signupTab = () => document.getElementById('signup-tab');
  const authError = () => document.getElementById('auth-error');
  const mainApp = () => document.getElementById('main-app');
  const userProfile = () => document.getElementById('user-profile');
  const userName = () => document.getElementById('user-name');
  const userAvatar = () => document.getElementById('user-avatar');
  const logoutBtn = () => document.getElementById('logout-btn');

  // ──────── INITIALIZE AUTH ──────────
  function init(onAuthChange) {
    onAuthChangeCallback = onAuthChange;
    setupAuthListeners();
    setupAuthStateObserver();
  }

  // ──────── AUTH STATE OBSERVER ──────────
  function setupAuthStateObserver() {
    auth.onAuthStateChanged(async (user) => {
      if (user) {
        currentUser = user;
        idToken = await user.getIdToken();

        // Refresh token every 50 minutes
        setInterval(async () => {
          if (auth.currentUser) {
            idToken = await auth.currentUser.getIdToken(true);
          }
        }, 50 * 60 * 1000);

        showApp(user);
        if (onAuthChangeCallback) onAuthChangeCallback(true, user);
      } else {
        currentUser = null;
        idToken = null;
        showAuthModal();
        if (onAuthChangeCallback) onAuthChangeCallback(false, null);
      }
    });
  }

  // ──────── EVENT LISTENERS ──────────
  function setupAuthListeners() {
    // Tab switching
    loginTab().addEventListener('click', () => switchTab('login'));
    signupTab().addEventListener('click', () => switchTab('signup'));

    // Login form
    loginForm().addEventListener('submit', async (e) => {
      e.preventDefault();
      clearError();
      setLoading(loginForm(), true);

      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value;

      try {
        await auth.signInWithEmailAndPassword(email, password);
      } catch (error) {
        showError(getAuthErrorMessage(error.code));
      } finally {
        setLoading(loginForm(), false);
      }
    });

    // Signup form
    signupForm().addEventListener('submit', async (e) => {
      e.preventDefault();
      clearError();

      const name = document.getElementById('signup-name').value.trim();
      const email = document.getElementById('signup-email').value.trim();
      const password = document.getElementById('signup-password').value;
      const confirmPassword = document.getElementById('signup-confirm').value;

      if (password !== confirmPassword) {
        showError('Passwords do not match.');
        return;
      }

      if (password.length < 6) {
        showError('Password must be at least 6 characters.');
        return;
      }

      setLoading(signupForm(), true);

      try {
        const credential = await auth.createUserWithEmailAndPassword(email, password);
        await credential.user.updateProfile({ displayName: name });
      } catch (error) {
        showError(getAuthErrorMessage(error.code));
      } finally {
        setLoading(signupForm(), false);
      }
    });

    // Reset form
    resetForm().addEventListener('submit', async (e) => {
      e.preventDefault();
      clearError();
      setLoading(resetForm(), true);

      const email = document.getElementById('reset-email').value.trim();

      try {
        await auth.sendPasswordResetEmail(email);
        showError('Password reset email sent! Check your inbox.', 'success');
        setTimeout(() => switchTab('login'), 3000);
      } catch (error) {
        showError(getAuthErrorMessage(error.code));
      } finally {
        setLoading(resetForm(), false);
      }
    });

    // Forgot password link
    document.getElementById('forgot-password').addEventListener('click', (e) => {
      e.preventDefault();
      switchTab('reset');
    });

    // Back to login from reset
    document.getElementById('back-to-login').addEventListener('click', (e) => {
      e.preventDefault();
      switchTab('login');
    });

    // Google Sign-In
    document.getElementById('google-login').addEventListener('click', async () => {
      clearError();
      try {
        await auth.signInWithPopup(googleProvider);
      } catch (error) {
        if (error.code !== 'auth/popup-closed-by-user') {
          showError(getAuthErrorMessage(error.code));
        }
      }
    });

    document.getElementById('google-signup').addEventListener('click', async () => {
      clearError();
      try {
        await auth.signInWithPopup(googleProvider);
      } catch (error) {
        if (error.code !== 'auth/popup-closed-by-user') {
          showError(getAuthErrorMessage(error.code));
        }
      }
    });

    // Logout
    logoutBtn().addEventListener('click', async () => {
      try {
        await auth.signOut();
      } catch (error) {
        console.error('Logout error:', error);
      }
    });
  }

  // ──────── TAB SWITCHING ──────────
  function switchTab(tab) {
    clearError();
    loginForm().hidden = tab !== 'login';
    signupForm().hidden = tab !== 'signup';
    resetForm().hidden = tab !== 'reset';

    loginTab().classList.toggle('auth-tab--active', tab === 'login');
    signupTab().classList.toggle('auth-tab--active', tab === 'signup');

    // Show/hide tabs bar for reset view
    const tabsBar = document.querySelector('.auth-tabs');
    if (tabsBar) tabsBar.style.display = tab === 'reset' ? 'none' : '';
  }

  // ──────── SHOW/HIDE UI ──────────
  function showAuthModal() {
    authModal().hidden = false;
    authOverlay().hidden = false;
    mainApp().classList.add('app--locked');
    userProfile().hidden = true;
  }

  function showApp(user) {
    authModal().hidden = true;
    authOverlay().hidden = true;
    mainApp().classList.remove('app--locked');

    // Update user profile in header
    userProfile().hidden = false;
    const displayName = user.displayName || user.email.split('@')[0];
    userName().textContent = displayName;

    if (user.photoURL) {
      userAvatar().src = user.photoURL;
      userAvatar().style.display = 'block';
    } else {
      userAvatar().style.display = 'none';
      const initials = document.getElementById('user-initials');
      if (initials) {
        initials.textContent = displayName.charAt(0).toUpperCase();
        initials.style.display = 'flex';
      }
    }
  }

  // ──────── ERROR HANDLING ──────────
  function showError(message, type = 'error') {
    const el = authError();
    el.textContent = message;
    el.className = `auth-error auth-error--${type}`;
    el.hidden = false;
  }

  function clearError() {
    const el = authError();
    el.hidden = true;
    el.textContent = '';
  }

  function setLoading(form, loading) {
    const btn = form.querySelector('button[type="submit"]');
    if (btn) {
      btn.disabled = loading;
      btn.classList.toggle('btn--loading', loading);
    }
  }

  function getAuthErrorMessage(code) {
    const messages = {
      'auth/email-already-in-use': 'This email is already registered. Try signing in.',
      'auth/invalid-email': 'Please enter a valid email address.',
      'auth/operation-not-allowed': 'This sign-in method is not enabled.',
      'auth/weak-password': 'Password must be at least 6 characters.',
      'auth/user-disabled': 'This account has been disabled.',
      'auth/user-not-found': 'No account found with this email.',
      'auth/wrong-password': 'Incorrect password. Try again.',
      'auth/invalid-credential': 'Invalid email or password.',
      'auth/too-many-requests': 'Too many attempts. Please wait and try again.',
      'auth/network-request-failed': 'Network error. Check your connection.',
      'auth/popup-blocked': 'Popup was blocked. Allow popups and try again.',
      'auth/account-exists-with-different-credential': 'Account exists with a different sign-in method.',
    };
    return messages[code] || 'Something went wrong. Please try again.';
  }

  // ──────── PUBLIC API ──────────
  function getToken() {
    return idToken;
  }

  function getUser() {
    return currentUser;
  }

  function isAuthenticated() {
    return !!currentUser;
  }

  return { init, getToken, getUser, isAuthenticated };
})();
