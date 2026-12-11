import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolvePlatformLink } from '../src/download-config.js';

const downloadConfig = JSON.parse(
  readFileSync(new URL('../src/download-links.json', import.meta.url), 'utf8')
);

test('download-links.json contains expected version and platform entries', () => {
  assert.equal(downloadConfig.version, '1.0.1/12/26');

  const win = downloadConfig.platforms.windows;
  assert.equal(win.available, true);
  assert.equal(
    win.url,
    'https://u.pcloud.link/publink/show?code=kZ5RKDJZh0XKTkp6pcbgsr5QtKwn4jGeNKalbpW5z5E88FO43kaH'
  );

  const android = downloadConfig.platforms.android;
  assert.equal(android.available, true);
  assert.equal(
    android.url,
    'https://u.pcloud.link/publink/show?code=kZQRKDJZaECuQcbom244COJw8uLx28rxgzKzc47mRiNALx5zYVoz'
  );

  const ios = downloadConfig.platforms.ios;
  assert.equal(ios.available, false);
  assert.equal(ios.statusText, 'Sắp ra mắt');
});

test('resolvePlatformLink handles external links, placeholders, and disabled platforms', () => {
  assert.deepEqual(resolvePlatformLink(downloadConfig.platforms.windows), {
    enabled: true,
    href: 'https://u.pcloud.link/publink/show?code=kZ5RKDJZh0XKTkp6pcbgsr5QtKwn4jGeNKalbpW5z5E88FO43kaH',
    external: true,
  });

  assert.deepEqual(resolvePlatformLink({ available: true, url: '#' }), {
    enabled: false,
    href: '#',
    external: false,
  });

  assert.deepEqual(resolvePlatformLink(downloadConfig.platforms.ios), {
    enabled: false,
    href: '#',
    external: false,
  });
});
