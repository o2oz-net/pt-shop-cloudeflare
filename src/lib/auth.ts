/**
 * 회원 인증 토큰. localStorage에 두어 새로고침 뒤에도 유지한다.
 */

const TOKEN_KEY = "shop_member_token";
const AUTH_EVENT = "shop-auth-changed";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(TOKEN_KEY, token);
    window.dispatchEvent(new Event(AUTH_EVENT));
  } catch {
    // storage may be unavailable (private mode, quota, etc.)
  }
}

export function clearToken(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(TOKEN_KEY);
    window.dispatchEvent(new Event(AUTH_EVENT));
  } catch {
    // ignore
  }
}

export function isLoggedIn(): boolean {
  return Boolean(getToken());
}

/** 세션 만료/미인증 시 로그인 화면으로 이동. */
export function redirectToLogin(nextPath?: string): void {
  if (typeof window === "undefined") return;
  clearToken();
  const next = nextPath || `${window.location.pathname}${window.location.search}`;
  const params = new URLSearchParams();
  if (next && next !== "/auth/login") {
    params.set("next", next);
  }
  const query = params.toString();
  window.location.assign(query ? `/auth/login?${query}` : "/auth/login");
}
