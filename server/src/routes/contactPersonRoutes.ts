import { Router } from "express";
import { getContactPerson, createContactPerson } from "../controllers/contactPersonController";

const router = Router()

router.get("/get-contacts", getContactPerson);
router.post("/add-contact", createContactPerson);

export default router;