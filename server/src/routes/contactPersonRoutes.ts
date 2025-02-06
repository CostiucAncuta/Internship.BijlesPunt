import { Router } from "express";
import { getContactPerson } from "../controllers/contactPersonController";

const router = Router()

router.get("/get-contacts", getContactPerson);

export default router;