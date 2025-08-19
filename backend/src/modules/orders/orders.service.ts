import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service.js";
type CreateOrderInput = { userId: string; items: { productId: string; qty:
number }[]; deliveryFee?: number };
@Injectable()
export class OrdersService {
constructor(private prisma: PrismaService) {}
async create({ userId, items, deliveryFee = 0 }: CreateOrderInput) {
const products = await this.prisma.product.findMany({ where: { id: { in:
items.map(i => i.productId) } } });
const subtotal = items.reduce((sum, i) => {
const p = products.find(p => p.id === i.productId);
if (!p) return sum;
return sum + p.price * i.qty;
}, 0);
const total = subtotal + deliveryFee;
return this.prisma.order.create({
data: {
userId,
subtotal,
deliveryFee,
total,
items: {
create: items.map(i => {
const p = products.find(p => p.id === i.productId)!;
return { productId: i.productId, qty: i.qty, unitPrice: p.price,
title: p.title };
})
}
},
include: { items: true }
});
}
}