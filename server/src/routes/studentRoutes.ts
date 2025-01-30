import express from "express";
import prisma from "../db";
import { body, validationResult } from "express-validator";
import { Request, Response } from "express";

const router = express.Router();

// Validation Middleware
const validateStudent = [
  body("first_name").notEmpty().withMessage("First name is required"),
  body("last_name").notEmpty().withMessage("Last name is required"),
  body("date_of_birth")
    .notEmpty()
    .isISO8601()
    .withMessage("Valid date of birth required"),
  body("street_name").notEmpty().withMessage("Street name is required"),
  body("street_number").notEmpty().withMessage("Street number is required"),
  body("postal_code").notEmpty().withMessage("Postal code is required"),
  body("city_name").notEmpty().withMessage("City name is required"),
  body("school").notEmpty().withMessage("School is required"),
  body("year_of_study").notEmpty().withMessage("Year of study is required"),
  body("field_of_study").notEmpty().withMessage("Field of study is required"),
];

const validateContactPerson = [
  body("contact_person.first_name")
    .optional()
    .notEmpty()
    .withMessage("First name is required"),
  body("contact_person.last_name")
    .optional()
    .notEmpty()
    .withMessage("Last name is required"),
  body("contact_person.street_name")
    .optional()
    .notEmpty()
    .withMessage("Street name is required"),
  body("contact_person.street_number")
    .optional()
    .notEmpty()
    .withMessage("Street number is required"),
  body("contact_person.city_name")
    .optional()
    .notEmpty()
    .withMessage("City name is required"),
  body("contact_person.postal_code")
    .optional()
    .isString()
    .withMessage("Postal code must be a string"),
  body("contact_person.email")
    .optional()
    .isEmail()
    .withMessage("Valid email is required"),
  body("contact_person.phone")
    .optional()
    .notEmpty()
    .withMessage("Phone number is required"),
];

// Route to register student (with optional contact person)
router.post(
  "/",
  // adminAuth, // You can re-enable this when you're ready
  validateStudent,
  validateContactPerson,
  async (req: Request, res: Response): Promise<void> => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }
    try {
      const {
        first_name,
        last_name,
        date_of_birth,
        street_name,
        street_number,
        postal_code,
        city_name,
        email,
        phone,
        school,
        year_of_study,
        field_of_study,
        notes,
        contact_person,
      } = req.body;

      const newStudent = await prisma.students.create({
        data: {
          first_name,
          last_name,
          date_of_birth: new Date(date_of_birth),
          street_name,
          street_number,
          postal_code,
          city_name,
          email,
          phone,
          school,
          year_of_study,
          field_of_study,
          notes,
          contact_person: contact_person
            ? {
                create: {
                  first_name: contact_person.first_name,
                  last_name: contact_person.last_name,
                  street_name: contact_person.street_name,
                  street_number: contact_person.street_number,
                  postal_code: contact_person.postal_code,
                  city_name: contact_person.city_name,
                  email: contact_person.email,
                  phone: contact_person.phone,
                },
              }
            : undefined,
        },
      });

      // Send response without returning
      res.status(201).json({
        message: "Student registered successfully",
        student: newStudent,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Server error" });
    }
  }
);

export default router;
