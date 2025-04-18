import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import axios from "axios";

const prisma = new PrismaClient();

const BREVO_API_KEY = process.env.BREVO_API_KEY;

interface lessonRequest {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  subject: string;
  level: string;
  message: string;
}

export const createLessonRequest = async (
  req: Request<{}, {}, lessonRequest>,
  res: Response
) => {
  try {
    const { firstName, lastName, email, phoneNumber, subject, level, message } =
      req.body;

    const newRequest = await prisma.lessonRequest.create({
      data: {
        firstName,
        lastName,
        email,
        phoneNumber,
        subject,
        level,
        message,
      },
    });

    const sender = {
      name: "BijlesPunt",
      email: "yannick@bijlespunt.be",
    };

    const userHtml = `
  <div style="max-width: 700px; margin: 0 auto; font-family: Arial, sans-serif; border: 1px solid #eee; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
    <div style="background-color: #f57c00; color: white; padding: 20px; text-align: center;">
      <h2 style="margin: 0; font-size: 26px;">Bevestiging van uw aanvraag</h2>
    </div>

    <div style="padding: 20px; color: #333;">
      <p style="font-size: 18px;">Beste <strong>${firstName}</strong>,</p>

      <p style="font-size: 18px;">
        We hebben uw aanvraag ontvangen voor <strong>${subject}</strong> (${level}).
      </p>

      <p style="font-size: 18px;">
        We nemen contact met u op via <strong>${email}</strong> of <strong>${phoneNumber}</strong>.
      </p>

      <p style="margin-top: 30px; font-size: 18px;">
        Met vriendelijke groeten,<br />
        <strong>Uw BijlesPunt</strong>
      </p>
    </div>

    <div style="background-color: #f9f9f9; text-align: center; font-size: 12px; color: #777; padding: 10px;">
      <p style="margin: 0;">Deze email is automatisch gegenereerd – u hoeft niet te antwoorden.</p>
    </div>
  </div>
`;

    const adminHtml = `
<div style="max-width: 700px; margin: 0 auto; font-family: Arial, sans-serif; border: 1px solid #eee; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
  <div style="background-color: #004085; color: white; padding: 20px; text-align: center;">
    <h2 style="margin: 0; font-size: 26px;">Nieuwe bijlesaanvraag</h2>
  </div>

  <div style="padding: 20px; color: #333; font-size: 18px;">
    <p>Er is een nieuwe aanvraag binnengekomen via het formulier op de website:</p>
    <ul style="list-style: none; padding-left: 0;">
      <li><strong>Naam:</strong> ${firstName} ${lastName}</li>
      <li><strong>Email:</strong> ${email}</li>
      <li><strong>Telefoon:</strong> ${phoneNumber}</li>
      <li><strong>Vak:</strong> ${subject}</li>
      <li><strong>Niveau:</strong> ${level}</li>
      <li><strong>Bericht:</strong> ${message || "Geen extra info."}</li>
    </ul>
  </div>

  <div style="background-color: #f9f9f9; text-align: center; font-size: 12px; color: #777; padding: 10px;">
    <p style="margin: 0;">Deze melding is automatisch verzonden naar de administratie.</p>
  </div>
</div>
`;

console.log("⏩ Klaar om email te verzenden naar gebruiker:", email);

    await axios.post(
      "https://api.brevo.com/v3/smtp/email",
      {
        sender,
        to: [{ email, name: `${firstName} ${lastName}` }],
        subject: "Uw bijlesaanvraag is succesvol ontvangen!",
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
        to: [{ email: "yannick@bijlespunt.be", name: "Admin" }],
        subject: "Nieuwe bijlesaanvraag via formulier",
        htmlContent: adminHtml,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "api-key": BREVO_API_KEY,
        },
      }
    );

    res.status(201).json({ success: true, data: newRequest });
  } catch (error) {
    console.error("Fout bij het opslaan van lesaanvraag:", error);
    res
      .status(500)
      .json({ success: false, error: "Serverfout bij e-mailverzending." });
  }
};
