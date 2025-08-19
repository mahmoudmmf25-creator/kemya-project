export type OrderStatus = "PENDING" | "PAID" | "SHIPPED" | "DELIVERED" | "CANCELLED";


export interface OrderItem {
productId: string;
title: string;
qty: number;
unitPrice: number;
}


export interface Order {
id: string;
userId: string;
status: OrderStatus;
items: OrderItem[];
subtotal: number;
deliveryFee: number;
total: number;
createdAt: string;
}