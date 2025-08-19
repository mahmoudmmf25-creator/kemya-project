import * as Joi from "joi";
export const validationSchema = Joi.object({
DATABASE_URL: Joi.string().uri().required(),
JWT_SECRET: Joi.string().min(24).required(),
CORS_ORIGINS: Joi.string().optional(),
PORT: Joi.number().default(4000)
});