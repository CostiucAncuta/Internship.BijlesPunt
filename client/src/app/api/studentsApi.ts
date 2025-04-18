//API create
import { API_URL } from "../config";
import { refreshAccessToken } from "./auth";

export const createStudent = async (
  studentData: any,
  contactPersonId?: number
) => {
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    console.error("No access token found.");
    return;
}

  try {
    const response = await fetch(`${API_URL}/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
      body: JSON.stringify({ ...studentData, contactPersonId }),
      credentials: 'include',
    });

    if (response.status === 401) {
      const newToken = await refreshAccessToken();
      if (newToken) {
        return createStudent(studentData, contactPersonId);
      }
      return { error: "Sessie verlopen, log opnieuw in."}
    }

    if (response.ok) {
      const result = await response.json();
      console.log(result);
      return result;
      
    } else {
      throw new Error("API fout");
    }
  } catch (error) {
    console.log("Fout bij het aanmaken van student", error);
  }
};

export const getStudent = async () => {
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    console.log("No access token found.");
    return;
  }

  console.log("Viewing student list", accessToken);

  try {
    const response = await fetch(`${API_URL}/students`,{
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}`,
      },
    });

    if (response.status === 401) {
      const newToken = await refreshAccessToken();
      if (newToken) {
        return getStudent();
      }
      return { error: "Sessie verlopen, log opnieuw in." }
    }

    if (!response.ok) {
      throw new Error("Error fetching students");
    }
    return await response.json();
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getStudentById = async (id: number) => {
  try {
    const response = await fetch(`${API_URL}/students/${id}`, {
      method: "GET",
      credentials: "include"
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed fetching student data.')
    }

    return await response.json();
  } catch (error) {
    console.log('Error fetching student data: ', error);
    return null;
  }
};

export const editStudent = async (id: number, studentData: any) => {
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    console.log("No access token found");
    return;
  }

  try {

    console.log("Payload que mando al backend:", studentData);

    if (studentData.contactPerson && !studentData.contactPersonId) {
      const contactResponse = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json", 
          "Authorization": `Bearer ${accessToken}`
        },
        credentials: "include",
        body: JSON.stringify(studentData.contactPerson),
      });

    

      if (!contactResponse.ok) {
        throw new Error("Failed to create contact person.");
      }

      const contactPerson = await contactResponse.json();
      studentData.contactPersonId = contactPerson.id; // Asignar el ID de la persona de contacto

      // Eliminar el campo contactPerson ya que lo hemos procesado
      delete studentData.contactPerson;
    }

    const response = await fetch(`${API_URL}/students/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken}`
      },
      credentials: "include",
      body: JSON.stringify(studentData),
    })

    if (response.status === 401) {
      const newToken = await refreshAccessToken();
      if (newToken) {
        return editStudent(id, studentData);
      }
      return { error: "Sessie verlopen, log opnieuw in."}
    }

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Error updating student.')
    }

    const updatedStudent = await response.json();
    return updatedStudent;
  } catch (error) {
    console.log("Error: ", error)
  }
}

export const deleteStudent = async (id: number) => {
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    console.log("No access token found.")
    return;
  }

  console.log("Sending DELETE request with token:", accessToken);

  try {
    const response = await fetch(`${API_URL}/students/${id}`, {
      method: "DELETE",
      credentials: "include",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
    })

    if (response.status === 401) {
      const newToken = await refreshAccessToken();
      if (newToken) {
        return deleteStudent(id);
      }
      return { error: "Sessie verlopen, log opnieuw in." }
    }

    if (response.ok) {
      console.log(response)
      return;
    } else {
      const errorData = await response.json();
      throw new Error(errorData.error || "Unknown error.");
    }
  } catch (error) {
    console.log(error);
   
  }
}

export const searchStudent = async (firstName: string) => {
  try {
    const response = await fetch(
      `${API_URL}/students/search?firstName=${encodeURIComponent(
        firstName
      )}`
    );

    if (!response.ok) {
      throw new Error("Error searching for student");
    }

    return await response.json();
  } catch (error) {
    console.error("Search student error:", error);
    throw error;
  }
};