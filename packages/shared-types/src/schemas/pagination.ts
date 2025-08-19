export interface PaginationQuery {
page?: number; // 1-based
limit?: number; // default 20
}
export interface Paginated<T> {
items: T[];
total: number;
page: number;
pages: number;
}