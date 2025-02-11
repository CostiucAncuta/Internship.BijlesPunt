import { Router } from "express";
import {
  getContactPerson,
  createContactPerson,
  deleteContactPerson,
} from "../controllers/contactPersonController";

const router = Router();

router.get("/get-contacts", getContactPerson);
router.post("/add-contact", createContactPerson);
router.delete("/delete/:id", deleteContactPerson);

export default router;
