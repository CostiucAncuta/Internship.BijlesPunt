import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import axios from "axios";

const prisma = new PrismaClient();

const BREVO_API_KEY = process.env.BREVO_API_KEY;

interface ContactForm {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  subject: string;
  message: string;
}

export const contactForm = async (req: Request, res: Response) => {
  const {
    firstName,
    lastName,
    email,
    phoneNumber,
    subject,
    message,
  }: ContactForm = req.body;

  try {
    const contactForm = await prisma.contactForm.create({
      data: {
        firstName,
        lastName,
        email,
        phoneNumber,
        subject,
        message,
      },
    });

    const sender = {
      name: "BijlesPunt",
      email: "info@bijlespunt.be",
    };

    const userHtml = `
  <p>Beste ${firstName},</p>
  <p>Bedankt voor uw bericht! We hebben uw aanvraag goed ontvangen.</p>
  <p>Onderwerp: <strong>${subject}</strong></p>
  <p>We nemen zo snel mogelijk contact met u op om uw vraag te bespreken.</p>
  <br/>
  <p>Met vriendelijke groet,<br/>
  Het BijlesPunt Team</p>
`;

    const adminHtml = `
<h2>Nieuwe contactaanvraag ontvangen</h2>
<p>Er is een nieuw formulier ingevuld via de website:</p>
<ul>
  <li><strong>Naam:</strong> ${firstName} ${lastName}</li>
  <li><strong>Email:</strong> ${email}</li>
  <li><strong>Telefoonnummer:</strong> ${phoneNumber}</li>
  <li><strong>Onderwerp:</strong> ${subject}</li>
  <li><strong>Bericht:</strong><br/>${message}</li>
</ul>
<p>👉 Gelieve zo snel mogelijk op deze aanvraag te reageren.</p>
`;

    await axios.post(
      "https://api.brevo.com/v3/smtp/email",
      {
        sender,
        to: [{ email, name: `${firstName} ${lastName}` }],
        subject: "Uw contactaanvraag is succesvol ontvangen!",
        htmlContent: userHtml,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "api-key": BREVO_API_KEY,
        },
      }
    );

    await axios.post(
      "https://api.brevo.com/v3/smtp/email",
      {
        sender,
        to: [{ email: "volodymyry94@gmail.com", name: "Admin" }],
        subject: "Nieuwe contactaanvraag via formulier",
        htmlContent: adminHtml,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "api-key": BREVO_API_KEY,
        },
      }
    );

    res.status(201).json(contactForm);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error sending message" });
  }
};

export const getContactForm = async (req: Request, res: Response) => {
  try {
    // Fetching all contact forms from the database
    const contactForms = await prisma.contactForm.findMany();

    // Returning the correct variable in the response
    res.status(200).json(contactForms);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error getting the contact forms" });
  }
};
