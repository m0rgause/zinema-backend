import { Request, Response, NextFunction } from "express";
import Joi from "joi";
import { AppError } from "./error-handler";

/**
 * Validation Middleware
 * Memvalidasi request body, query params, atau route params menggunakan Joi schema
 */
export const validate =
  (schema: Joi.ObjectSchema, property: "body" | "query" | "params" = "body") =>
  (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false, // Return semua error, bukan hanya yang pertama
      stripUnknown: true, // Hapus field yang tidak ada di schema
    });

    if (error) {
      const errorMessage = error.details
        .map((detail) => detail.message)
        .join(", ");

      return next(new AppError(`Validation error: ${errorMessage}`, 400));
    }

    // Replace request dengan validated value
    req[property] = value;
    next();
  };
