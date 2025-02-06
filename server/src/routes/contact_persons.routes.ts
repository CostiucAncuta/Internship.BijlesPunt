import { Router } from "express";
import {
  createContactPerson,
  getContactPerson,
} from "../controllers/contact_persons_Controller";

const router = Router();

// Create a new contact person
router.post("/add", createContactPerson);

// Fetch all contact persons
router.get("/all", getContactPerson);

export default router;
