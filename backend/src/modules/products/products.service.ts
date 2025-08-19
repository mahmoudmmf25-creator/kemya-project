import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service.js";
@Injectable()
export class ProductsService {
constructor(private prisma: PrismaService) {}
list(page = 1, limit = 20) {
const skip = (page - 1) * limit;
return this.prisma.product.findMany({ skip, take: limit, orderBy: {
createdAt: "desc" } });
}
byId(id: string) {
return this.prisma.product.findUnique({ where: { id } });
}
}