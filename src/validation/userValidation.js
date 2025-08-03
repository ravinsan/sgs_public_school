import { check } from "express-validator";
import Prisma from "../../prisma/prisma.js";

export const userValidation = [
    // Name Validation
    check("name")
      .trim()
      .notEmpty()
      .withMessage("Name is required"),
  
    // Email Validation
    check("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Invalid email format")
        .custom(async (value) => {
        const existingUser = await Prisma.user.findFirst({
            where: { email: value },
        });

        if (existingUser) {
            throw new Error("Email already exists");
        }
        }),
  
    // Password Validation
    check("password")
      .notEmpty()
      .withMessage("Password is required")
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters long"),
  
    // Role ID Validation
    check("role_id")
        .notEmpty()
        .withMessage("Role ID is required")
        .isInt()
        .withMessage("Role ID must be an integer")
        .toInt()
        .custom(async (value) => {
        const role = await Prisma.role.findUnique({
            where: { id: value },
        });

        if (!role) {
            throw new Error("Invalid Role ID");
        }
        }),
        
    // Status Validation
    check("status")
      .notEmpty()
      .withMessage("Status is required")
      .isInt({ min: 0, max: 1 })
      .withMessage("Status must be an integer (0 for Inactive, 1 for Active)")
      .toInt(),
  ];
  

  export const userUpdateValidation = [
    // Name Validation
    check("name")
      .trim()
      .notEmpty()
      .withMessage("Name is required"),
      
    // Role ID Validation
    check("role_id")
      .notEmpty()
      .withMessage("Role ID is required")
      .isInt()
      .withMessage("Role ID must be an integer")
      .custom(async (value) => {
        const role = await Prisma.role.findUnique({
          where: { id: value },
        });
  
        if (!role) {
          throw new Error("Invalid Role ID");
        }
      }),
  
    // Status Validation
    check("status")
      .notEmpty()
      .withMessage("Status is required")
      .isInt({ min: 0, max: 1 })
      .withMessage("Status must be an integer (0 for Inactive, 1 for Active)")
      .toInt(),
  ];

