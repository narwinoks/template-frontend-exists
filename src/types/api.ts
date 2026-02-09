export interface ApiResponse<T> {
  status: boolean;
  message: T;
  data: T;
}

export interface MetaPagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface PaginatedResponse<T> extends ApiResponse<T> {
  meta: MetaPagination;
}