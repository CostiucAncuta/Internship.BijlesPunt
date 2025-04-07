//API create
import { API_URL } from "../config";
import { refreshAccessToken } from "./auth";
export const createStudent = async (
  studentData: any,
  contactPersonId?: number
) => {
  let accessToken = sessionStorage.getItem("accessToken");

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

//TODO: API get

export const getStudent = async () => {
  try {
    const response = await fetch(`${API_URL}/students`,{
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Error fetching students");
    }
    return await response.json();
  } catch (error) {
    console.log(error);
    throw error;
  }
};

//TODO: API delete

export const deleteStudent = async (id: number) => {
  try {
    const response = await fetch(`${API_URL}/students/${id}`, {
      method: "DELETE",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    })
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


//TODO: API update
// export const updateStudent = async (id: any, studentData: any) => {
//   try {
//     const response = await fetch(
//       `${API_URL}/students/${id}`,
//       {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(studentData),
//       }
//     );

//     if (!response.ok) {
//       throw new Error("Error updating student");
//     }
//     return await response.json();
//   } catch (error) {
//     console.log(error);
//     throw error;
//   }
// };
