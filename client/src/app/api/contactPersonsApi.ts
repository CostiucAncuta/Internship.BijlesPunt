import { API_URL } from "../config";
//API create
export const createContactPerson = async (contactPerson: any) => {
  console.log("Data to send", contactPerson);

  try {
    const response = await fetch(`${API_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contactPerson),
      credentials: "include",
    });

    // console.log("API response:", response);

    if (response.ok) {
      const result = await response.json();
      return result.id;
    } else {
      throw new Error("Error with the API response");
    }
  } catch (error) {
    console.log(error);
  }
};

const getContactPerson = async (): Promise<any[] | null> => {
  try {
    const response = await fetch(`${API_URL}/contact`, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch contact person data");
    }
    return await response.json();
  } catch (error) {
    console.log("Error fetching contact person data:", error);
    return null;
  }
};
