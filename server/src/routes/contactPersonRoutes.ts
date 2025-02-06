import { Router } from "express";
import {
  getContactPerson,
  createContactPerson,
  updateContactPerson,
  deleteContactPerson,
} from "../controllers/contactPersonController";

const router = Router();

router.get("/getcontacts", getContactPerson);
router.post("/addcontact", createContactPerson);
router.post("/updatecontact", updateContactPerson);
router.delete("/deletecontact/:id", deleteContactPerson);

export default router;
