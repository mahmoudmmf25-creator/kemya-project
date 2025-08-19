import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { DatabaseModule } from "./database/database.module.js";
import { UsersModule } from "./modules/users/users.module.js";
import { AuthModule } from "./modules/auth/auth.module.js";
import { ProductsModule } from "./modules/products/products.module.js";
import { OrdersModule } from "./modules/orders/orders.module.js";
import { HealthModule } from "./modules/health/health.module.js";
import appConfig from "./config/app.config.js";
import { validationSchema } from "./config/validation.js";
@Module({
imports: [
ConfigModule.forRoot({ isGlobal: true, load: [appConfig],
validationSchema }),
DatabaseModule,
AuthModule,
UsersModule,
ProductsModule,
OrdersModule,
HealthModule
]
})
export class AppModule {}