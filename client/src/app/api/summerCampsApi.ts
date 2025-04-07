import { API_URL } from "../config";

export const summerCampsForm = async (summerCamps: any) => {
  try {
    const response = await fetch(`${API_URL}/summer-Camps`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(summerCamps),
    });

    if (response.ok) {
      const result = await response.json();
      return result;
    }
  } catch (error) {
    console.error("Error sending contact us form.");
    throw error;
  }
};
