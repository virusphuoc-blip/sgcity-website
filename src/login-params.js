export const INVALID_LINK_MESSAGE = 'Link đăng nhập không hợp lệ, hãy mở lại từ game.';

const PORT_PATTERN = /^[1-9]\d{3,4}$/;
const STATE_PATTERN = /^[A-Za-z0-9_-]+$/;
const MIN_PORT = 1024;
const MAX_PORT = 65535;

export function parseLoginParams(search) {
  const params = new URLSearchParams(search || '');
  const rawPort = params.get('port');
  const rawState = params.get('state');

  if (!rawPort || !PORT_PATTERN.test(rawPort)) {
    return { valid: false, error: INVALID_LINK_MESSAGE };
  }

  const port = Number(rawPort);
  if (!Number.isInteger(port) || port < MIN_PORT || port > MAX_PORT) {
    return { valid: false, error: INVALID_LINK_MESSAGE };
  }

  if (!rawState || !STATE_PATTERN.test(rawState)) {
    return { valid: false, error: INVALID_LINK_MESSAGE };
  }

  return {
    valid: true,
    port,
    state: rawState,
    callbackUrl: `http://127.0.0.1:${port}/callback`,
  };
}

export function buildCallbackPayload({
  state,
  idToken,
  refreshToken = '',
  email = '',
  displayName = '',
}) {
  return {
    state: String(state ?? ''),
    id_token: String(idToken ?? ''),
    refresh_token: String(refreshToken ?? ''),
    email: String(email ?? ''),
    display_name: String(displayName ?? ''),
  };
}

export function mapFirebaseAuthError(error) {
  const code = error?.code || '';

  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'Bạn đã đóng cửa sổ đăng nhập Google. Hãy bấm nút bên trên để thử lại.';
    case 'auth/cancelled-popup-request':
      return 'Yêu cầu đăng nhập trước đó đã bị hủy. Hãy bấm thử lại.';
    case 'auth/popup-blocked':
      return 'Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép mở popup rồi bấm thử lại.';
    case 'auth/network-request-failed':
      return 'Không thể kết nối tới máy chủ đăng nhập. Vui lòng kiểm tra mạng và thử lại.';
    case 'auth/unauthorized-domain':
      return 'Tên miền hiện tại chưa được cấp phép đăng nhập. Vui lòng liên hệ hỗ trợ.';
    case 'auth/user-disabled':
      return 'Tài khoản Google này đã bị vô hiệu hóa.';
    case 'auth/operation-not-allowed':
      return 'Phương thức đăng nhập bằng Google hiện chưa được bật.';
    default:
      return 'Đăng nhập không thành công. Vui lòng bấm thử lại.';
  }
}
