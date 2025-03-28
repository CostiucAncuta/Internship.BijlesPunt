import { API_URL } from "../config";

export const submitLessonRequest = async (formData: any) => {
  try {
    const response = await fetch(`${API_URL}/lesson-request`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error("Fout bij het verzenden van de aanvraag.");
    }

    return await response.json();
  } catch (error) {
    console.error("Fout bij lesaanvraag:", error);
    throw error;
  }
};
