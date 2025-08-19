import "reflect-metadata";
import { Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { AppModule } from "./app.module.js";
async function bootstrap() {
const app = await NestFactory.create(AppModule, { bufferLogs: true });
const logger = new Logger("Bootstrap");
const config = app.get(ConfigService);
app.enableCors({ origin: config.get("CORS_ORIGINS")?.split(",") ?? ["*"] });
app.use(helmet());
app.use(rateLimit({ windowMs: 60_000, limit: 120 }));
const port = Number(process.env.PORT ?? 4000);
await app.listen(port);
logger.log(`API listening on http://localhost:${port}`);
}
bootstrap();