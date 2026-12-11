import './styles/main.css';
import './styles/login.css';
import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  browserPopupRedirectResolver,
  inMemoryPersistence,
  initializeAuth,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import downloadConfig from './download-links.json';
import {
  buildCallbackPayload,
  mapFirebaseAuthError,
  parseLoginParams,
} from './login-params.js';

const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyBvgQ_SU_TYpn8CX1ZDPnuZH-duS2oDNo0',
  authDomain: 'vhp-driving-3d.firebaseapp.com',
  projectId: 'vhp-driving-3d',
  storageBucket: 'vhp-driving-3d.firebasestorage.app',
  messagingSenderId: '484792783919',
  appId: '1:484792783919:web:c3e6e48f2b64987bca62da',
};

let authInstance = null;

function getFirebaseAuth() {
  if (!authInstance) {
    const app = initializeApp(FIREBASE_CONFIG);
    authInstance = initializeAuth(app, {
      persistence: inMemoryPersistence,
      popupRedirectResolver: browserPopupRedirectResolver,
    });
  }
  return authInstance;
}

function submitCallbackForm(callbackUrl, payload) {
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = callbackUrl;
  form.style.display = 'none';

  Object.entries(payload).forEach(([name, value]) => {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = name;
    input.value = value;
    form.appendChild(input);
  });

  document.body.appendChild(form);
  form.submit();
}

function initLoginPage() {
  const versionText = `Phiên bản ${downloadConfig.version}`;
  document.querySelectorAll('[data-version-label]').forEach((el) => {
    el.textContent = versionText;
  });

  const btn = document.getElementById('btn-google-login');
  const statusEl = document.getElementById('login-status');
  const descEl = document.getElementById('login-desc');

  if (!btn || !statusEl) return;

  const setStatus = (message, tone = 'neutral') => {
    statusEl.textContent = message;
    statusEl.dataset.tone = tone;
  };

  const parsed = parseLoginParams(window.location.search);

  if (!parsed.valid) {
    btn.hidden = true;
    btn.disabled = true;
    if (descEl) {
      descEl.hidden = true;
    }
    setStatus(parsed.error, 'error');
    return;
  }

  btn.hidden = false;
  btn.disabled = false;
  setStatus('Sẵn sàng đăng nhập bằng tài khoản Google của bạn.', 'neutral');

  let isSigningIn = false;

  btn.addEventListener('click', async () => {
    if (isSigningIn) return;

    const currentParams = parseLoginParams(window.location.search);
    if (!currentParams.valid) {
      btn.hidden = true;
      btn.disabled = true;
      setStatus(currentParams.error, 'error');
      return;
    }

    isSigningIn = true;
    btn.disabled = true;
    setStatus('Đang mở cửa sổ đăng nhập Google…', 'info');

    try {
      const auth = getFirebaseAuth();
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });

      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const idToken = await user.getIdToken();
      const refreshToken = user.refreshToken || '';

      const payload = buildCallbackPayload({
        state: currentParams.state,
        idToken,
        refreshToken,
        email: user.email || '',
        displayName: user.displayName || '',
      });

      setStatus('Đăng nhập xong, đang quay lại game…', 'success');

      try {
        await signOut(auth);
      } catch {
        // Không ảnh hưởng tới việc chuyển token về game.
      }

      window.setTimeout(() => {
        submitCallbackForm(currentParams.callbackUrl, payload);
      }, 120);
    } catch (error) {
      isSigningIn = false;
      btn.disabled = false;
      setStatus(mapFirebaseAuthError(error), 'error');
    }
  });
}

initLoginPage();
