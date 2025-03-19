const { body, validationResult } = require("express-validator");
import type { Request, Response, NextFunction } from "express";

export const validateStudent = [
  body("firstName").trim().notEmpty(),
  body("lastName").trim().notEmpty(),
  body("birthDate").trim().notEmpty().isISO8601(),
  body("school").trim().notEmpty(),
  body("studyYear").trim().notEmpty(),
  body("studyField").trim().notEmpty(),
  body("notes").optional(),
  body("email")
    .if(({ req }: { req: Request }) => !req.body.showContactPerson)
    .trim()
    .notEmpty()
    .isEmail()
    .withMessage("Ongeldig e-mailadres.")
    .normalizeEmail(),

  body("phoneNumber")
    .if(({ req }: { req: Request }) => !req.body.showContactPerson)
    .trim()
    .notEmpty(),

  body("street").trim().notEmpty(),
  body("houseNumber").trim().notEmpty(),
  body("bus").trim().optional(),
  body("city").trim().notEmpty(),
  body("postalCode")
    .trim()
    .isPostalCode("BE")
    .withMessage("Ongeldige postcode."),
];

export const validateContactPerson = [
  body("contactPerson").custom((value: any, { req }: { req: Request }) => {
    if (
      req.body.showContactPerson &&
      (!value || Object.keys(value).length === 0)
    ) {
      throw new Error();
    }
    return true;
  }),

  // Validate fields **only if the checkbox is checked**
  body("contactPerson.firstName")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .notEmpty(),
  body("contactPerson.lastName")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .notEmpty(),
  body("contactPerson.email")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .notEmpty()
    .isEmail()
    .withMessage("Ongeldig e-mailadres.")
    .normalizeEmail(),
  body("contactPerson.phoneNumber")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .notEmpty(),
  body("contactPerson.street")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .notEmpty(),
  body("contactPerson.houseNumber")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .notEmpty(),
  body("contactPerson.bus").trim().optional(),
  body("contactPerson.postalCode")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .isPostalCode("BE")
    .withMessage("Ongeldige postcode."),
  body("contactPerson.city")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .notEmpty(),
];

export const validateCoach = [
  body("firstName").trim().notEmpty(),
  body("lastName").trim().notEmpty(),
  body("birthDate").trim().notEmpty().isISO8601(),
  body("socialSecurityNumber").trim().notEmpty(),
  body("email")
    .trim()
    .notEmpty()
    .isEmail()
    .withMessage("Ongeldig e-mailadres.")
    .normalizeEmail(),
  body("phoneNumber").trim().notEmpty(),
  body("street").trim().notEmpty(),
  body("houseNumber").trim().notEmpty(),
  body("bus").trim().optional(),
  body("city").trim().notEmpty(),
  body("postalCode")
    .trim()
    .isPostalCode("BE")
    .withMessage("Ongeldige postcode."),
  body("subjectsAndLevels")
    .isArray()
    .withMessage("Vakken en niveaus zijn verplicht.")
    .notEmpty()
    .withMessage("Ten minste één vak met niveau is verplicht."),
  body("subjectsAndLevels.*.subject")
    .trim()
    .notEmpty()
    .withMessage("Vak is verplicht."),
  body("subjectsAndLevels.*.educationalLevel")
    .trim()
    .notEmpty()
    .withMessage("Onderwijsniveau is verplicht."),
];

// Validation handler middleware

export const handleValidationErrors = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const errors = validationResult(req); // Collect validation errors

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }

  next();
};
