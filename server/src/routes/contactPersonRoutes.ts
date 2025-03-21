import { Router } from "express";
import {
  getContactPerson,
  createContactPerson,
  deleteContactPerson,
} from "../controllers/contactPersonController";
import {
  validateContactPerson,
  handleValidationErrors,
} from "../middleware/validation";

const router = Router();

router.get("/", getContactPerson);
//TODO: Create a ENDPOINT to get a contactperson by ID.
//TODO: Create a ENDPOINT to get a contact person data.
router.post(
  "/",
  [...validateContactPerson, handleValidationErrors],
  createContactPerson
);
router.delete("/:id", deleteContactPerson);

export default router;
