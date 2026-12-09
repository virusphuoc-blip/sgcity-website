import test from 'node:test';
import assert from 'node:assert/strict';
import { ADMIN_EMAIL, firebaseConfig, isFirebaseConfigured } from '../src/firebase-config.js';
import {
  DEFAULT_SITE_CONFIG,
  formatChangelogToText,
  mergeSiteConfig,
  parseChangelogText,
  validateDownloadUrl,
} from '../src/site-config.js';
import { isAuthorizedAdmin, validateAdminForm } from '../src/admin-validation.js';

test('default firebaseConfig uses placeholders and reports unconfigured', () => {
  assert.equal(isFirebaseConfigured(firebaseConfig), false);
  assert.equal(
    isFirebaseConfigured({
      apiKey: 'AIzaSyRealKey123',
      authDomain: 'vhp-driving-3d.firebaseapp.com',
      projectId: 'vhp-driving-3d',
      appId: '1:123456:web:abcdef',
    }),
    true
  );
});

test('admin authorization only allows virusphuoc@gmail.com', () => {
  assert.equal(isAuthorizedAdmin('virusphuoc@gmail.com', ADMIN_EMAIL), true);
  assert.equal(isAuthorizedAdmin('VIRUSPHUOC@gmail.com ', ADMIN_EMAIL), true);
  assert.equal(isAuthorizedAdmin('other@gmail.com', ADMIN_EMAIL), false);
  assert.equal(isAuthorizedAdmin('', ADMIN_EMAIL), false);
  assert.equal(isAuthorizedAdmin(null, ADMIN_EMAIL), false);
});

test('URL validation accepts valid https/http and empty, rejects malformed URLs', () => {
  assert.equal(validateDownloadUrl('').ok, true);
  assert.equal(validateDownloadUrl('https://cdn.example.com/sgcity.exe').ok, true);
  assert.equal(validateDownloadUrl('not-a-url').ok, false);
  assert.equal(validateDownloadUrl('ftp://cdn.example.com/sgcity.exe').ok, false);
  assert.equal(validateDownloadUrl('https://localhost/file.exe').ok, false);
});

test('validateAdminForm validates 3 platforms (Windows, Android, iOS), version and theme', () => {
  const valid = validateAdminForm({
    version: '1.0.1/12/26',
    defaultTheme: 'gta-sunset',
    bannerText: 'Bản mới đã sẵn sàng!',
    windowsUrl: 'https://downloads.vhphuoc.io.vn/sgcity-win.exe',
    windowsSize: '480 MB',
    androidUrl: 'https://downloads.vhphuoc.io.vn/sgcity.apk',
    androidSize: '310 MB',
    iosUrl: '',
    iosSize: '',
    changelogText: '1.0.1/12/26 | 10/12/2026\n- Tối ưu Quận 1',
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.payload.defaultTheme, 'gta-sunset');
  assert.equal(valid.payload.iosUrl, '');

  const invalid = validateAdminForm({
    version: '',
    defaultTheme: 'unknown-theme',
    windowsUrl: 'bad-link',
    windowsSize: '480 MB',
    androidUrl: '',
    androidSize: '310 MB',
    iosUrl: 'javascript:alert(1)',
    iosSize: '',
    changelogText: '',
  });
  assert.equal(invalid.ok, false);
  assert.ok(invalid.errors.version);
  assert.ok(invalid.errors.defaultTheme);
  assert.ok(invalid.errors.windowsUrl);
  assert.ok(invalid.errors.androidUrl);
  assert.ok(invalid.errors.iosUrl);
});

test('changelog round-trip and mergeSiteConfig defaults', () => {
  const text = formatChangelogToText(DEFAULT_SITE_CONFIG.changelog);
  const parsed = parseChangelogText(text);
  assert.equal(parsed.length, DEFAULT_SITE_CONFIG.changelog.length);
  assert.equal(parsed[0].version, '1.0.1/12/26');

  const merged = mergeSiteConfig({ defaultTheme: 'cyber-blue', iosUrl: 'https://testflight.apple.com/join/abc' });
  assert.equal(merged.defaultTheme, 'cyber-blue');
  assert.equal(merged.iosUrl, 'https://testflight.apple.com/join/abc');
  assert.equal(merged.version, '1.0.1/12/26');
});
