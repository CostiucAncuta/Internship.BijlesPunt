import { Router } from "express";
import {
  getContactPerson,
  createContactPerson,
  updateContactPerson,
  deleteContactPerson,
} from "../controllers/contactPersonController";

const router = Router();

router.get("/get-contacts", getContactPerson);
router.post("/add-contact", createContactPerson);
router.post("/update-contact", updateContactPerson);
router.delete("/delete-contact/:id", deleteContactPerson);

export default router;
