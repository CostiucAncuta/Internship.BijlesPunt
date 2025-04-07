import { API_URL } from "../config";

interface SummerCampRegistration {
  firstName: string;
  lastName: string;
  parentFirstName: string;
  parentLastName: string;
  email: string;
  phoneNumber: string;
  street: string;
  houseNumber: string;
  bus?: string;
  postalCode: string;
  city: string;
  selectedPeriod: string;
  dropOffBefore9: boolean;
  pickUpAfter16: boolean;
  notes?: string;
}

export const summerCampsForm = async (summerCamps: SummerCampRegistration) => {
  try {
    const response = await fetch(`${API_URL}/summer-camps`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(summerCamps),
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error sending contact us form.");
    throw error;
  }
};
