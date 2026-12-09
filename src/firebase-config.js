/**
 * Cấu hình Firebase cho project game SG City: `vhp-driving-3d`.
 *
 * TODO: Điền thông số Firebase Web App thật của project `vhp-driving-3d`
 * (lấy tại Firebase Console -> Project settings -> General -> Your apps -> Web app)
 * HOẶC cấu hình biến môi trường `VITE_FIREBASE_*` trên Vercel / `.env.local`.
 *
 * Khi còn giữ giá trị placeholder `TODO_...`, trang chủ sẽ dùng cấu hình mặc định
 * trong `src/site-config.js` và trang `/quan-tri` sẽ hiện thông báo "Chưa cấu hình Firebase".
 */
const env = import.meta.env || {};

export const firebaseConfig = {
  // TODO: Điền Web API Key của project vhp-driving-3d
  apiKey: env.VITE_FIREBASE_API_KEY || 'TODO_API_KEY',
  // TODO: Điền Auth Domain (thường là vhp-driving-3d.firebaseapp.com)
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || 'TODO_AUTH_DOMAIN',
  // TODO: Điền Project ID (vhp-driving-3d)
  projectId: env.VITE_FIREBASE_PROJECT_ID || 'TODO_PROJECT_ID',
  // TODO: Điền Storage Bucket (thường là vhp-driving-3d.firebasestorage.app hoặc .appspot.com)
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || 'TODO_STORAGE_BUCKET',
  // TODO: Điền Messaging Sender ID
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || 'TODO_MESSAGING_SENDER_ID',
  // TODO: Điền App ID
  appId: env.VITE_FIREBASE_APP_ID || 'TODO_APP_ID',
};

export const ADMIN_EMAIL = 'virusphuoc@gmail.com';
export const SITE_CONFIG_COLLECTION = 'siteConfig';
export const SITE_CONFIG_DOC_ID = 'downloads';

const REQUIRED_KEYS = ['apiKey', 'authDomain', 'projectId', 'appId'];

export function isFirebaseConfigured(config = firebaseConfig) {
  return REQUIRED_KEYS.every((key) => {
    const val = typeof config?.[key] === 'string' ? config[key].trim() : '';
    return val.length > 0 && !val.startsWith('TODO_') && !val.startsWith('YOUR_');
  });
}
