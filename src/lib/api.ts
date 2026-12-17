import axios, { AxiosRequestConfig } from "axios";
import { getToken, redirectToLogin } from "./auth";
import { API_BASE_URL } from "./config";
import type { ApiResponse } from "./types";

export { API_BASE_URL };

export const httpClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

function isPublicAuthRequest(config?: AxiosRequestConfig) {
  const url = String(config?.url || "");
  return (
    url.includes("/api/v1/shop/auth/login") ||
    url.includes("/api/v1/shop/auth/signup")
  );
}

function isMemberApiRequest(config?: AxiosRequestConfig) {
  const url = String(config?.url || "");
  return url.includes("/api/v1/shop/member/");
}

let redirectingToLogin = false;

httpClient.interceptors.request.use((config) => {
  if (isPublicAuthRequest(config) || !isMemberApiRequest(config)) {
    return config;
  }
  const token = getToken();
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      if (
        isMemberApiRequest(error.config) &&
        !isPublicAuthRequest(error.config) &&
        !redirectingToLogin
      ) {
        redirectingToLogin = true;
        redirectToLogin();
      }
    }
    return Promise.reject(error);
  }
);

export class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApiError";
  }
}

/** `{ success, data, message }` 를 풀고 data만 반환한다. */
export async function unwrap<T>(
  request: Promise<{ data: ApiResponse<T> }>
): Promise<T> {
  const response = await request;
  const body = response.data;
  if (!body?.success) {
    throw new ApiError(body?.message || "요청에 실패했습니다.");
  }
  return body.data;
}
