import { Router } from "express";
import {
  createContactPerson,
  getContactPerson,
} from "../controllers/contact_persons_Controller";

const router = Router();

// Fetch all contact persons
router.get("/all", getContactPerson);

// Create a new student
router.get("/add", createContactPerson);

export default router;
