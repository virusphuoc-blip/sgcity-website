import {
  VALID_THEME_IDS,
  parseChangelogText,
  validateDownloadUrl,
} from './site-config.js';

export function isAuthorizedAdmin(email, adminEmail) {
  if (typeof email !== 'string' || typeof adminEmail !== 'string') return false;
  return email.trim().toLowerCase() === adminEmail.trim().toLowerCase();
}

export function validateAdminForm(raw) {
  const errors = {};

  const version = (raw.version || '').trim();
  if (!version) {
    errors.version = 'Vui lòng nhập số phiên bản (ví dụ: 1.0.1/12/26).';
  }

  const defaultTheme = (raw.defaultTheme || '').trim();
  if (!VALID_THEME_IDS.has(defaultTheme)) {
    errors.defaultTheme = 'Giao diện mặc định không hợp lệ.';
  }

  const winCheck = validateDownloadUrl(raw.windowsUrl, { allowEmpty: true });
  if (!winCheck.ok) {
    errors.windowsUrl = winCheck.error;
  }

  const androidCheck = validateDownloadUrl(raw.androidUrl, { allowEmpty: true });
  if (!androidCheck.ok) {
    errors.androidUrl = androidCheck.error;
  }

  const iosCheck = validateDownloadUrl(raw.iosUrl, { allowEmpty: true });
  if (!iosCheck.ok) {
    errors.iosUrl = iosCheck.error;
  }

  const windowsSize = (raw.windowsSize || '').trim();
  const androidSize = (raw.androidSize || '').trim();
  const iosSize = (raw.iosSize || '').trim();

  if (windowsSize && !winCheck.value) {
    errors.windowsUrl = 'Bạn đã nhập dung lượng Windows nhưng đang để trống link tải (.exe).';
  }
  if (androidSize && !androidCheck.value) {
    errors.androidUrl = 'Bạn đã nhập dung lượng Android nhưng đang để trống link tải (.apk).';
  }
  if (iosSize && !iosCheck.value) {
    errors.iosUrl = 'Bạn đã nhập dung lượng iOS nhưng đang để trống link tải iOS.';
  }

  const changelog = parseChangelogText(raw.changelogText || '');
  const bannerText = (raw.bannerText || '').trim();

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    payload: {
      version,
      defaultTheme,
      bannerText,
      windowsUrl: winCheck.value,
      windowsSize,
      androidUrl: androidCheck.value,
      androidSize,
      iosUrl: iosCheck.value,
      iosSize,
      changelog,
    },
  };
}
