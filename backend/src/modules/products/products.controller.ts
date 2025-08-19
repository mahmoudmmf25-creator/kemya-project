import { Controller, Get, Param, Query } from "@nestjs/common";
import { ProductsService } from "./products.service.js";
@Controller("products")
export class ProductsController {
constructor(private products: ProductsService) {}
@Get()
list(@Query("page") page?: string, @Query("limit") limit?: string) {
return this.products.list(Number(page ?? 1), Number(limit ?? 20));
}
@Get(":id")
get(@Param("id") id: string) {
return this.products.byId(id);
}
}