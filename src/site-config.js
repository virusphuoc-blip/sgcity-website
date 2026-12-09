import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import {
  firebaseConfig,
  isFirebaseConfigured,
  SITE_CONFIG_COLLECTION,
  SITE_CONFIG_DOC_ID,
} from './firebase-config.js';

export const APP_VERSION = '1.0.1/12/26';
export const THEME_STORAGE_KEY = 'sgcity_theme';

export const THEMES = [
  {
    id: 'neon-saigon',
    name: 'Neon Sài Gòn',
    shortName: 'Neon SG',
    description: 'Nền tối neon hồng + cyan, skyline Sài Gòn về đêm',
  },
  {
    id: 'gta-sunset',
    name: 'Hoàng hôn GTA',
    shortName: 'Hoàng hôn',
    description: 'Cam cháy + tím hoàng hôn đậm chất thế giới mở',
  },
  {
    id: 'cyber-blue',
    name: 'Cyber Xanh',
    shortName: 'Cyber Xanh',
    description: 'Xanh dương + cyan, lưới công nghệ tối giản hi-tech',
  },
];

export const VALID_THEME_IDS = new Set(THEMES.map((t) => t.id));

export const DEFAULT_SITE_CONFIG = {
  version: APP_VERSION,
  defaultTheme: 'neon-saigon',
  bannerText: '',
  windowsUrl: '',
  windowsSize: '',
  androidUrl: '',
  androidSize: '',
  iosUrl: '',
  iosSize: '',
  changelog: [
    {
      version: '1.0.1/12/26',
      date: '10/12/2026',
      highlights: [
        'Tối ưu hiệu năng bản đồ Quận 1 TP.HCM (2×2 km) mượt hơn trên máy tầm trung',
        'Cân bằng đồng bộ vị trí xe trong phòng chơi online tối đa 8 người',
        'Bổ sung hiệu ứng đèn đường và biển hiệu neon khu vực trung tâm Sài Gòn',
      ],
    },
    {
      version: '1.0.0/12/26',
      date: '01/12/2026',
      highlights: [
        'Ra mắt bản đồ đường phố thật Quận 1 TP.HCM cùng 32 mẫu xe quen thuộc (Vios, Camry, Wave, Nouvo...)',
        'Hỗ trợ đầy đủ chế độ chơi đơn tự do, học lái xe, nhiệm vụ, mua nhà và vũ khí + cướp xe',
        'Mở chế độ chơi online tối đa 8 người/phòng với đăng nhập Google',
      ],
    },
  ],
};

export function normalizeThemeId(themeId) {
  return VALID_THEME_IDS.has(themeId) ? themeId : DEFAULT_SITE_CONFIG.defaultTheme;
}

export function getSavedUserTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return VALID_THEME_IDS.has(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function saveUserTheme(themeId) {
  if (!VALID_THEME_IDS.has(themeId)) return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, themeId);
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export function applyTheme(themeId) {
  const valid = normalizeThemeId(themeId);
  document.documentElement.setAttribute('data-theme', valid);
  return valid;
}

export function validateDownloadUrl(rawUrl, { allowEmpty = true } = {}) {
  const value = typeof rawUrl === 'string' ? rawUrl.trim() : '';
  if (!value) {
    return allowEmpty
      ? { ok: true, value: '' }
      : { ok: false, error: 'Đường dẫn không được để trống.' };
  }
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    return { ok: false, error: 'Đường dẫn phải bắt đầu bằng https:// hoặc http:// và đúng định dạng URL.' };
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { ok: false, error: 'Chỉ chấp nhận đường dẫn http:// hoặc https://.' };
  }
  if (!parsed.hostname || !parsed.hostname.includes('.')) {
    return { ok: false, error: 'Tên miền trong đường dẫn không hợp lệ.' };
  }
  return { ok: true, value: parsed.toString() };
}

export function parseChangelogText(rawText) {
  if (Array.isArray(rawText)) {
    return rawText;
  }
  const text = typeof rawText === 'string' ? rawText.trim() : '';
  if (!text) return [];

  const blocks = text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const parsed = [];

  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;

    let version = '';
    let date = '';
    let startIdx = 0;

    const first = lines[0];
    if (!first.startsWith('-') && !first.startsWith('•')) {
      const parts = first.split('|').map((p) => p.trim());
      version = parts[0] || '';
      date = parts[1] || '';
      startIdx = 1;
    }

    const highlights = lines
      .slice(startIdx)
      .map((l) => l.replace(/^[-•*]\s*/, '').trim())
      .filter(Boolean);

    if (version || highlights.length) {
      parsed.push({
        version: version || DEFAULT_SITE_CONFIG.version,
        date,
        highlights: highlights.length ? highlights : [version],
      });
    }
  }

  return parsed;
}

export function formatChangelogToText(changelog) {
  if (typeof changelog === 'string') return changelog;
  if (!Array.isArray(changelog) || changelog.length === 0) return '';
  return changelog
    .map((entry) => {
      const header = entry.date ? `${entry.version} | ${entry.date}` : entry.version;
      const items = (entry.highlights || []).map((item) => `- ${item}`).join('\n');
      return items ? `${header}\n${items}` : header;
    })
    .join('\n\n');
}

export function mergeSiteConfig(remoteData) {
  if (!remoteData || typeof remoteData !== 'object') {
    return { ...DEFAULT_SITE_CONFIG };
  }

  const changelog = Array.isArray(remoteData.changelog)
    ? remoteData.changelog
    : typeof remoteData.changelog === 'string'
      ? parseChangelogText(remoteData.changelog)
      : DEFAULT_SITE_CONFIG.changelog;

  return {
    version:
      typeof remoteData.version === 'string' && remoteData.version.trim()
        ? remoteData.version.trim()
        : DEFAULT_SITE_CONFIG.version,
    defaultTheme: normalizeThemeId(remoteData.defaultTheme),
    bannerText: typeof remoteData.bannerText === 'string' ? remoteData.bannerText.trim() : '',
    windowsUrl: typeof remoteData.windowsUrl === 'string' ? remoteData.windowsUrl.trim() : '',
    windowsSize: typeof remoteData.windowsSize === 'string' ? remoteData.windowsSize.trim() : '',
    androidUrl: typeof remoteData.androidUrl === 'string' ? remoteData.androidUrl.trim() : '',
    androidSize: typeof remoteData.androidSize === 'string' ? remoteData.androidSize.trim() : '',
    iosUrl: typeof remoteData.iosUrl === 'string' ? remoteData.iosUrl.trim() : '',
    iosSize: typeof remoteData.iosSize === 'string' ? remoteData.iosSize.trim() : '',
    changelog: changelog.length ? changelog : DEFAULT_SITE_CONFIG.changelog,
  };
}

let cachedApp = null;

export function getFirebaseApp() {
  if (!isFirebaseConfigured()) return null;
  if (cachedApp) return cachedApp;
  const apps = getApps();
  cachedApp = apps.length ? apps[0] : initializeApp(firebaseConfig);
  return cachedApp;
}

export async function loadSiteConfig() {
  if (!isFirebaseConfigured()) {
    return { config: { ...DEFAULT_SITE_CONFIG }, source: 'default' };
  }
  try {
    const app = getFirebaseApp();
    const db = getFirestore(app);
    const snap = await getDoc(doc(db, SITE_CONFIG_COLLECTION, SITE_CONFIG_DOC_ID));
    if (snap.exists()) {
      return { config: mergeSiteConfig(snap.data()), source: 'firestore' };
    }
    return { config: { ...DEFAULT_SITE_CONFIG }, source: 'default' };
  } catch (err) {
    console.warn('[SG City] Không thể tải cấu hình Firestore, dùng mặc định:', err?.message || err);
    return { config: { ...DEFAULT_SITE_CONFIG }, source: 'fallback' };
  }
}

export async function saveSiteConfig(payload, updatedByEmail) {
  if (!isFirebaseConfigured()) {
    throw new Error('Chưa cấu hình Firebase trong src/firebase-config.js.');
  }
  const app = getFirebaseApp();
  const db = getFirestore(app);
  const docRef = doc(db, SITE_CONFIG_COLLECTION, SITE_CONFIG_DOC_ID);
  await setDoc(
    docRef,
    {
      ...payload,
      updatedBy: updatedByEmail || '',
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}
