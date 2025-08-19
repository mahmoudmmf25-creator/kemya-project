import { Body, Controller, Post } from "@nestjs/common";
import { OrdersService } from "./orders.service.js";
@Controller("orders")
export class OrdersController {
constructor(private orders: OrdersService) {}
@Post()
create(@Body() body: { userId: string; items: { productId: string; qty:
number }[]; deliveryFee?: number }) {
return this.orders.create(body);
}
}