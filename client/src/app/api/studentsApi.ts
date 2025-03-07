//API create
export const createStudent = async (
  studentData: any,
  contactPersonId?: number
) => {
  // console.log("Data to send:", studentData); // Verify that the sent data is accurated

  try {
    const response = await fetch("http://localhost:4000/students/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...studentData, contactPersonId }),
      credentials: 'include',
    });

    // console.log("API response:", response);

    if (response.ok) {
      const result = await response.json();
      return result;
    } else {
      throw new Error("Error with the API response");
    }
  } catch (error) {
    console.log(error);
  }
};

//TODO: API get

export const getStudent = async () => {
  try {
    const response = await fetch("http://localhost:4000/students/all");

    if (!response.ok) {
      throw new Error("Error fetching students");
    }
    return await response.json();
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const searchStudent = async (firstName: string) => {
  try {
    const response = await fetch(
      `http://localhost:4000/students/search?firstName=${encodeURIComponent(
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
//       `http://localhost:4000/students/update/${id}`,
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
//TODO: API delete
