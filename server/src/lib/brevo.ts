import axios, { type AxiosResponse } from "axios";
import _ from "lodash";
import dotenv from "dotenv";

dotenv.config();

// console.log("API Key:", process.env.BREVO_API_KEY);

const makeRequestToBrevo = async ({
  path,
  data,
}: {
  path: string;
  data: Record<string, any>;
}): Promise<{
  originalResponse?: AxiosResponse;
  loggableResponse: Pick<AxiosResponse, "status" | "statusText" | "data">;
}> => {
  const response = await axios({
    method: "POST",
    url: `https://api.brevo.com/v3/${path}`,
    headers: {
      accept: "application/json",
      "api-key": process.env.BREVO_API_KEY,
      "content-type": "application/json",
    },
    data,
  });
  return {
    originalResponse: response,
    loggableResponse: _.pick(response, ["status", "statusText", "data"]),
  };
};

export const sendEmailThroughBrevo = async ({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) => {
  return await makeRequestToBrevo({
    path: "smtp/email",
    data: {
      subject,
      htmlContent: html,
      sender: {
        email: process.env.FROM_EMAIL_ADDRESS,
        name: process.env.FROM_EMAIL_NAME,
      },
      to: [{ email: to }],
    },
  });
};

export const sendAdminNotificationEmail = async ({
  childName,
  parentName,
  selectedPeriod,
  dropOffBefore9,
  pickUpAfter16,
  notes,
}: {
  childName: string;
  parentName: string;
  selectedPeriod: string;
  dropOffBefore9: boolean;
  pickUpAfter16: boolean;
  notes?: string;
}) => {
  return await sendEmailThroughBrevo({
    to: "yannick@3dsoftwarelab.com",
    subject: "Nieuwe Zomerkamp Registratie",
    html: `
    <h2>Nieuwe registratie voor Makers Zomerkamp</h2>
    <ul>
    <li>Kind: ${childName} </li>
    <li>Ouder: ${parentName} </li>
    <li>Periode: ${selectedPeriod}</li>
   ${dropOffBefore9 ? "<li><strong>Vooropvang:</strong> vanaf 8h</li>" : ""}
  ${pickUpAfter16 ? "<li><strong>Naopvang:</strong> tot 18h</li>" : ""}
      </ul>
       ${notes ? `<h2>Opmerkingen</h2><p>${notes}</p>` : ""}
    `,
  });
};

export const sendSummerCampRegistrationEmail = async ({
  to,
  childFirstName,
  childLastName,
  parentFirstName,
  parentLastName,
  phoneNumber,
  address,
  selectedPeriod,
  dropOffBefore9,
  pickUpAfter16,
  notes,
}: {
  to: string;
  childFirstName: string;
  childLastName: string;
  parentFirstName: string;
  parentLastName: string;
  phoneNumber: string;
  address: {
    street: string;
    houseNumber: string;
    bus?: string;
    postalCode: string;
    city: string;
  };
  selectedPeriod: string;
  dropOffBefore9: boolean;
  pickUpAfter16: boolean;
  notes?: string;
}) => {
  const [startDate, endDate] = selectedPeriod.split("-");
  const price = selectedPeriod.includes("01/07/2025-04/07/2025")
    ? "156 €"
    : "195 €";
  const duration = selectedPeriod.includes("01/07/2025-04/07/2025")
    ? "4 dagen"
    : "5 dagen";

  const htmlContent = `
    <h1>Bedankt voor je inschrijving bij BijlesPunt!</h1>
    <p>Beste ${parentFirstName} ${parentLastName},</p>
    <p>We hebben je inschrijving voor het Makers Zomerkamp ontvangen. Hieronder vind je een overzicht van de gegevens:</p>
    
    <h2>Inschrijvingsgegevens</h2>
    <ul>
      <li><strong>Kind:</strong> ${childFirstName} ${childLastName}</li>
      <li><strong>Periode:</strong> ${startDate} tot ${endDate} (${duration})</li>
      <li><strong>Prijs:</strong> ${price}</li>
      <li><strong>Locatie:</strong> Bredabaan 364, 2930 Brasschaat</li>
      <li><strong>Uren:</strong> 9h - 16h</li>
      ${dropOffBefore9 ? "<li><strong>Vooropvang:</strong> vanaf 8h</li>" : ""}
      ${pickUpAfter16 ? "<li><strong>Naopvang:</strong> tot 18h</li>" : ""}
    </ul>

    <h2>Contactgegevens</h2>
    <ul>
      <li><strong>Ouder/voogd:</strong> ${parentFirstName} ${parentLastName}</li>
      <li><strong>Telefoon:</strong> ${phoneNumber}</li>
      <li><strong>Adres:</strong> ${address.street} ${address.houseNumber}${
    address.bus ? ` bus ${address.bus}` : ""
  }, ${address.postalCode} ${address.city}</li>
    </ul>

    ${notes ? `<h2>Opmerkingen</h2><p>${notes}</p>` : ""}

    <h2>Belangrijke informatie</h2>
    <p>Het zomerkamp is speciaal ontworpen voor kinderen van 10 tot 14 jaar. We bieden een unieke mix van activiteiten zoals 3D printen, programmeren, snijplotten en het bouwen van elektronische circuits.</p>
    
    <p>Als je nog vragen hebt, aarzel dan niet om contact met ons op te nemen.</p>
    
    <p>Met vriendelijke groeten,<br>Het BijlesPunt team</p>
  `;

  return await sendEmailThroughBrevo({
    to,
    subject: "Bevestiging inschrijving Makers Zomerkamp",
    html: htmlContent,
  });
};
