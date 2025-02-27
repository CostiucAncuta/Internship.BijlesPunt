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

router.get("/get-contacts", getContactPerson);
router.post(
  "/add-contact",
  [...validateContactPerson, handleValidationErrors],
  createContactPerson
);
router.delete("/delete/:id", deleteContactPerson);

export default router;
