import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as argon2 from "argon2";
import { UsersService } from "../users/users.service.js";
@Injectable()
export class AuthService {
constructor(private users: UsersService, private jwt: JwtService) {}
async login(email: string, password: string) {
const user = await this.users.findByEmail(email);
if (!user) throw new UnauthorizedException("Invalid credentials");
const ok = await argon2.verify(user.password, password);
if (!ok) throw new UnauthorizedException("Invalid credentials");
const token = await this.jwt.signAsync({ sub: user.id, role: user.role });
return { token };
}
}