import { Router } from "express";
import {
  getContactPerson,
  createContactPerson,
  deleteContactPerson,
} from "../controllers/contactPersonController";

const router = Router();

router.get("/getcontacts", getContactPerson);
router.post("/addcontact", createContactPerson);
router.delete("/deletecontact/:id", deleteContactPerson);

export default router;
