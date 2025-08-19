import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service.js";
@Injectable()
export class UsersService {
constructor(private prisma: PrismaService) {}
findByEmail(email: string) {
return this.prisma.user.findUnique({ where: { email } });
}
me(id: string) {
return this.prisma.user.findUnique({ where: { id }, select: { id: true,
email: true, name: true, role: true, createdAt: true } });
}
}