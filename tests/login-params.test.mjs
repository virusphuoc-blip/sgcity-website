import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INVALID_LINK_MESSAGE,
  buildCallbackPayload,
  mapFirebaseAuthError,
  parseLoginParams,
} from '../src/login-params.js';

test('parseLoginParams accepts valid port (1024-65535) and safe state', () => {
  assert.deepEqual(parseLoginParams('?port=12345&state=test123'), {
    valid: true,
    port: 12345,
    state: 'test123',
    callbackUrl: 'http://127.0.0.1:12345/callback',
  });

  assert.deepEqual(parseLoginParams('?port=1024&state=abc_DEF-09'), {
    valid: true,
    port: 1024,
    state: 'abc_DEF-09',
    callbackUrl: 'http://127.0.0.1:1024/callback',
  });

  assert.deepEqual(parseLoginParams('?port=65535&state=A'), {
    valid: true,
    port: 65535,
    state: 'A',
    callbackUrl: 'http://127.0.0.1:65535/callback',
  });
});

test('parseLoginParams rejects missing or invalid port/state', () => {
  const invalidQueries = [
    '',
    '?port=12345',
    '?state=test123',
    '?port=1023&state=test123',
    '?port=65536&state=test123',
    '?port=0&state=test123',
    '?port=-1234&state=test123',
    '?port=01234&state=test123',
    '?port=1234.5&state=test123',
    '?port=12345abc&state=test123',
    '?port=12345&state=',
    '?port=12345&state=bad%20state',
    '?port=12345&state=bad/state',
    '?port=12345&state=bad@state',
    '?port=12345&state=<script>',
  ];

  for (const query of invalidQueries) {
    assert.deepEqual(
      parseLoginParams(query),
      { valid: false, error: INVALID_LINK_MESSAGE },
      `Expected invalid for query: ${query}`
    );
  }
});

test('buildCallbackPayload returns exact required form fields', () => {
  assert.deepEqual(
    buildCallbackPayload({
      state: 'st_1',
      idToken: 'id-tok',
      refreshToken: 'ref-tok',
      email: 'player@example.com',
      displayName: 'Người chơi',
    }),
    {
      state: 'st_1',
      id_token: 'id-tok',
      refresh_token: 'ref-tok',
      email: 'player@example.com',
      display_name: 'Người chơi',
    }
  );

  assert.deepEqual(
    buildCallbackPayload({ state: 'st_2', idToken: 'tok' }),
    {
      state: 'st_2',
      id_token: 'tok',
      refresh_token: '',
      email: '',
      display_name: '',
    }
  );
});

test('mapFirebaseAuthError returns clear Vietnamese error messages', () => {
  assert.match(
    mapFirebaseAuthError({ code: 'auth/popup-closed-by-user' }),
    /đóng cửa sổ/i
  );
  assert.match(
    mapFirebaseAuthError({ code: 'auth/popup-blocked' }),
    /chặn cửa sổ/i
  );
  assert.match(
    mapFirebaseAuthError({ code: 'auth/network-request-failed' }),
    /mạng/i
  );
  assert.match(
    mapFirebaseAuthError({ code: 'auth/unknown-error' }),
    /thử lại/i
  );
});
