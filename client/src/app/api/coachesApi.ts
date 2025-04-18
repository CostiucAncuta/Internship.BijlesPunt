import { refreshAccessToken } from "./auth";
import { API_URL } from "../config";

export const createCoach = async (coachData: any) => {
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    console.error("No access token found.");
    return;
}

  try {
    const response = await fetch(`${API_URL}/coaches`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken}`,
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

export const getCoaches = async () => {
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    console.log("No access token found");
    return;
  }

  console.log('Viewing coaches list', accessToken);

  try {
    const response = await fetch(`${API_URL}/coaches`, {
      method: "GET",
      credentials: "include",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}`},
    })

    if (response.status === 401) {
      const newToken = await refreshAccessToken();
      if (newToken) {
        return getCoaches();
      }
      return { error: "Sessie verlopen, log opnieuw in." }
    }

    if (!response.ok) {
      throw new Error('Failed to fetch coaches data')
    }
    return await response.json();

  } catch (error) {
    console.log('Error fetching coaches data:', error);
    return null;
  }
}

export const getCoachById = async (id: number) => {
  try{
    const response = await fetch(`${API_URL}/coaches/${id}`,{
      method:"GET",
      credentials: "include"
    })

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed fetching coach data');
    }

    return await response.json();
  } catch (error) {
    console.log('Error fetching coach data: ', error);
    return null;
  }
};

export const editCoach = async (id: number, coachData: any) => {
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    console.log("No access token found");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/coaches/${id}`, {
      method: "PATCH",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
      },
      credentials: "include",
      body: JSON.stringify(coachData),
    })

    if (response.status === 401) {
      const newToken = await refreshAccessToken();
      if (newToken) {
        return editCoach(id, coachData);
      }
      return { error: "Sessie verlopen, log opnieuw in. "}
    }

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Error updating coach');
    }
  
      const updatedCoach = await response.json();
      return updatedCoach;
    
    
  } catch (error) {
    console.log("Error:", error)
  }
}

export const deleteCoach = async (id: number) => {
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    console.log("No access token found.");
    return;
  }
  try {
    const response = await fetch(`${API_URL}/coaches/${id}`, {
      method: "DELETE",
      credentials: "include",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
    })

    if (response.status === 401) {
      const newToken = await refreshAccessToken();
      if (newToken) {
        return deleteCoach(id);
      }
      return { error: "Sessie verlopen, log opnieuw in." }
    }

    if (response.ok) {
      console.log(response)
      return;
    } else {
      const errorData = await response.json();
      throw new Error(errorData.error || "Unknown error.")
    }
  } catch (error) {
    console.log(error);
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
