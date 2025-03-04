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
  body("contactPersonData").custom((value: any, { req }: { req: Request }) => {
    if (
      req.body.showContactPerson &&
      (!value || Object.keys(value).length === 0)
    ) {
      throw new Error();
    }
    return true;
  }),

  // Validate fields **only if the checkbox is checked**
  body("contactPersonData.firstName")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .notEmpty(),
  body("contactPersonData.lastName")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .notEmpty(),
  body("contactPersonData.email")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .notEmpty()
    .isEmail()
    .withMessage("Ongeldig e-mailadres.")
    .normalizeEmail(),
  body("contactPersonData.phoneNumber")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .notEmpty(),
  body("contactPersonData.street")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .notEmpty(),
  body("contactPersonData.houseNumber")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .notEmpty(),
  body("contactPersonData.bus").trim().optional(),
  body("contactPersonData.postalCode")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .isPostalCode("BE")
    .withMessage("Ongeldige postcode."),
  body("contactPersonData.city")
    .if(body("showcontactPerson").exists().notEmpty())
    .trim()
    .notEmpty(),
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
