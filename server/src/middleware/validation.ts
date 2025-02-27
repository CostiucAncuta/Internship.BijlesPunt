import { Request, Response, NextFunction } from "express";
import { body, validationResult } from "express-validator";

// Validation rules for student registration
export const validateStudent = [
  body("firstName").trim().notEmpty().withMessage("Voornaam is verplicht."),
  body("lastName").trim().notEmpty().withMessage("Naam is verplicht."),
  body("birthDate")
    .isISO8601()
    .withMessage("Ongeldige geboortedatum. Gebruik het formaat YYYY-MM-DD."),
  body("school").trim().notEmpty().withMessage("School is verplicht."),
  body("studyYear").trim().notEmpty().withMessage("Studiejaar is verplicht."),
  body("studyField")
    .trim()
    .notEmpty()
    .withMessage("Studiegebied is verplicht."),
  body("postalCode")
    .trim()
    .isPostalCode("BE")
    .withMessage("Ongeldige postcode."),
  body("email")
    .optional()
    .isEmail()
    .withMessage("Ongeldig e-mailadres.")
    .normalizeEmail(),
  body("phoneNumber")
    .optional()
    .matches(/^\+[0-9]{1,3} [0-9]{3} [0-9]{3} [0-9]{3}$/)
    .withMessage(
      "Telefoonnummer moet het formaat + (landcode) XXX XXX XXX hebben."
    ),

  // Middleware to check for validation errors
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];
