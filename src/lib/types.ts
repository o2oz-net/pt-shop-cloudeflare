/** 백엔드 `{ success, data, message }` 봉투. */

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
