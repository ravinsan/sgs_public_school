import { check } from "express-validator";
import Prisma from "../../prisma/prisma.js";

export const roleValidation = [
  check("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .custom(async (value) => {
      const existingRole = await Prisma.role.findFirst({  
        where: { name: value },
      });

      if (existingRole) {
        throw new Error("Role name already exists");
      }
    }),

    check("status")
    .notEmpty()
    .withMessage("Status is required")
    .isInt({ min: 0, max: 1 }) 
    .toInt() 
    .withMessage("Status must be an integer (0 for Inactive, 1 for Active)"),
];

export const roleUpdateValidation = [
  check("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .custom(async (value, { req }) => {
      if (!req.params.id) {
        throw new Error("Role ID is required for updating");
      }

      const roleId = parseInt(req.params.id, 10);
      if (isNaN(roleId)) {
        throw new Error("Invalid Role ID");
      }

      const existingRole = await Prisma.role.findFirst({
        where: {
          name: value,
          NOT: { id: roleId }, 
        },
      });

      if (existingRole) {
        throw new Error("Role name already exists");
      }
    }),

  check("status")
    .notEmpty()
    .withMessage("Status is required")
    .isInt({ min: 0, max: 1 })
    .withMessage("Status must be an integer (0 for Inactive, 1 for Active)")
    .toInt(), 
];

