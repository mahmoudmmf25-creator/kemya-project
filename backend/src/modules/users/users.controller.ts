import { Controller, Get, Req } from "@nestjs/common";
import { UsersService } from "./users.service.js";
@Controller("users")
export class UsersController {
constructor(private users: UsersService) {}
@Get("me")
me(@Req() req: any) {
const id = req.user?.userId;
if (!id) return { error: "not authenticated" };
return this.users.me(id);
}
}