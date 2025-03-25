import express from 'express';
import { contactForm, getContactForm } from '../controllers/inquireFormsControllers';

const router = express.Router();

router.post('/', contactForm);
router.get('/', getContactForm);

export default router;