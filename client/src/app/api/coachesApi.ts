import { refreshAccessToken } from "./auth";
import { API_URL } from "../config";

export const createCoach = async (coachData: any) => {
  let accessToken = sessionStorage.getItem("accessToken");
  try {
    const response = await fetch(`${API_URL}/coaches`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(coachData),
      credentials: "include",
    });

    if (response.status === 401) {
      const newToken = await refreshAccessToken();
      if (newToken) {
        return createCoach(coachData); // retry
      }
      // ❗️важливо — не просто повернути об'єкт, а кинути помилку:
      throw new Error("Sessie verlopen. Log opnieuw in.");
    }

    if (response.ok) {
      return await response.json();
    } else {
      const result = await response.json();
      throw new Error(result.message || "Er is een fout opgetreden bij het registreren.");
    }
  } catch (error) {
    console.error("Fout bij het aanmaken van coach:", error);
    throw error;
  }
};

export const getCoaches = async (): Promise<any[] | null> => {
  try {
    const response = await fetch(`${API_URL}/coaches`, {
      method: "GET",
      credentials: "include"
    })

    if (!response.ok) {
      throw new Error('Failed to fetch coaches data')
    }
    return await response.json();

  } catch (error) {
    console.log('Error fetching coaches data:', error);
    return null;
  }
}

export const searchCoaches = async (firstName: string) => {
  try {
    const response = await fetch(
      `${API_URL}/coaches/search?firstName=${firstName}`
    );
    if (!response.ok) {
      throw new Error("Search failed");
    }
    return await response.json();
  } catch (error) {
    console.error("Error searching coaches:", error);
    throw error;
  }
};
