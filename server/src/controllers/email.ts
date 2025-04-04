// import { Request, Response } from "express";
// import * as SibApiV3Sdk from "sib-api-v3-sdk";
// import dotenv from "dotenv";

// dotenv.config();

// const apiKey = process.env.BREVO_KEY;

// SibApiV3Sdk.ApiClient.instance.authentications["api-key"].apiKey = apiKey;

// export const sendEmail = async (req: Request, res: Response) => {
//     try {
//         const { name, email, message } = req.body;

//         const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();
//         const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail({
//             sender: { email: "info@bijlespunt.com", name: "BijlesPunt" },
//             to: [{ email: email }],
//             subject: "Bedankt voor uw bericht",
           
//     }
// }