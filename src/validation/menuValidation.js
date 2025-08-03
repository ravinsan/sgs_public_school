import { check } from "express-validator";

export const menuValidation = [
  check("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required"),

  check("url")
    .trim()
    .notEmpty()
    .withMessage("URL is required"),

  check("status")
    .notEmpty()
    .withMessage("Status is required")
    .isInt({ min: 0, max: 1 })
    .withMessage("Status must be an integer (0 for Inactive, 1 for Active)")
    .toInt(),

  check("order_id")
    .optional()
    .isInt()
    .withMessage("Order ID must be an integer")
    .toInt(),

  check("parent_id")
    .optional()
    .isInt()
    .withMessage("Parent ID must be an integer")
    .toInt(),
];
