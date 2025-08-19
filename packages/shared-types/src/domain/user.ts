export type UserRole = "CUSTOMER" | "VENDOR" | "ADMIN";
export interface User {
id: string;
email: string;
name: string;
phone?: string;
role: UserRole;
createdAt: string;
}