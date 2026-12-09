import './styles/themes.css';
import './styles/main.css';
import './styles/admin.css';
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { ADMIN_EMAIL, isFirebaseConfigured } from './firebase-config.js';
import {
  DEFAULT_SITE_CONFIG,
  applyTheme,
  formatChangelogToText,
  getFirebaseApp,
  getSavedUserTheme,
  loadSiteConfig,
  saveSiteConfig,
} from './site-config.js';
import { isAuthorizedAdmin, validateAdminForm } from './admin-validation.js';

const views = {
  unconfigured: document.getElementById('view-unconfigured'),
  login: document.getElementById('view-login'),
  denied: document.getElementById('view-denied'),
  admin: document.getElementById('view-admin'),
};

function showView(activeKey) {
  Object.entries(views).forEach(([key, el]) => {
    if (el) el.hidden = key !== activeKey;
  });
}

function setFeedback(type, message) {
  const box = document.getElementById('form-feedback');
  if (!box) return;
  if (!message) {
    box.hidden = true;
    box.textContent = '';
    return;
  }
  box.className = `admin-alert admin-alert--${type}`;
  box.textContent = message;
  box.hidden = false;
}

function clearFieldErrors() {
  document.querySelectorAll('[data-error-for]').forEach((el) => {
    el.textContent = '';
  });
}

function showFieldErrors(errors) {
  clearFieldErrors();
  Object.entries(errors || {}).forEach(([field, msg]) => {
    const el = document.querySelector(`[data-error-for="${field}"]`);
    if (el) el.textContent = msg;
  });
}

function populateForm(config) {
  const form = document.getElementById('admin-config-form');
  if (!form) return;
  form.windowsUrl.value = config.windowsUrl || '';
  form.windowsSize.value = config.windowsSize || '';
  form.androidUrl.value = config.androidUrl || '';
  form.androidSize.value = config.androidSize || '';
  form.iosUrl.value = config.iosUrl || '';
  form.iosSize.value = config.iosSize || '';
  form.version.value = config.version || DEFAULT_SITE_CONFIG.version;
  form.defaultTheme.value = config.defaultTheme || DEFAULT_SITE_CONFIG.defaultTheme;
  form.bannerText.value = config.bannerText || '';
  form.changelogText.value = formatChangelogToText(config.changelog);
}

function readFormValues(form) {
  return {
    windowsUrl: form.windowsUrl.value,
    windowsSize: form.windowsSize.value,
    androidUrl: form.androidUrl.value,
    androidSize: form.androidSize.value,
    iosUrl: form.iosUrl.value,
    iosSize: form.iosSize.value,
    version: form.version.value,
    defaultTheme: form.defaultTheme.value,
    bannerText: form.bannerText.value,
    changelogText: form.changelogText.value,
  };
}

function bindFormSubmit(getUserEmail) {
  const form = document.getElementById('admin-config-form');
  const saveBtn = document.getElementById('btn-save-config');
  if (!form || !saveBtn) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearFieldErrors();
    setFeedback('', '');

    const result = validateAdminForm(readFormValues(form));
    if (!result.ok) {
      showFieldErrors(result.errors);
      setFeedback('error', 'Vui lòng kiểm tra lại các trường báo lỗi bên dưới.');
      return;
    }

    saveBtn.disabled = true;
    saveBtn.textContent = 'Đang lưu...';
    try {
      await saveSiteConfig(result.payload, getUserEmail());
      setFeedback('success', 'Đã lưu cấu hình thành công! Trang chủ sẽ cập nhật ngay.');
    } catch (err) {
      setFeedback('error', `Lưu thất bại: ${err?.message || 'Lỗi không xác định.'}`);
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = 'Lưu cấu hình';
    }
  });
}

function initAdmin() {
  applyTheme(getSavedUserTheme() || DEFAULT_SITE_CONFIG.defaultTheme);

  if (!isFirebaseConfigured()) {
    showView('unconfigured');
    return;
  }

  const app = getFirebaseApp();
  const auth = getAuth(app);
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  let currentUserEmail = '';

  const loginBtn = document.getElementById('btn-google-login');
  const loginError = document.getElementById('login-error');
  const logoutBtn = document.getElementById('btn-logout');
  const deniedLogoutBtn = document.getElementById('btn-denied-logout');

  if (loginBtn) {
    loginBtn.addEventListener('click', async () => {
      if (loginError) loginError.hidden = true;
      loginBtn.disabled = true;
      try {
        await signInWithPopup(auth, provider);
      } catch (err) {
        if (loginError) {
          loginError.textContent = `Đăng nhập thất bại: ${err?.message || 'Vui lòng thử lại.'}`;
          loginError.hidden = false;
        }
      } finally {
        loginBtn.disabled = false;
      }
    });
  }

  const handleLogout = async () => {
    await signOut(auth);
  };
  if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
  if (deniedLogoutBtn) deniedLogoutBtn.addEventListener('click', handleLogout);

  bindFormSubmit(() => currentUserEmail);

  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      currentUserEmail = '';
      showView('login');
      return;
    }

    currentUserEmail = user.email || '';
    if (!isAuthorizedAdmin(currentUserEmail, ADMIN_EMAIL)) {
      const deniedEmailEl = document.getElementById('denied-email');
      if (deniedEmailEl) deniedEmailEl.textContent = currentUserEmail || '(không rõ email)';
      showView('denied');
      return;
    }

    const emailEl = document.getElementById('admin-email-display');
    if (emailEl) emailEl.textContent = currentUserEmail;

    showView('admin');
    setFeedback('', '');
    const { config } = await loadSiteConfig();
    populateForm(config);
  });
}

initAdmin();
