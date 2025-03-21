//API create
export const createContactPerson = async (contactPerson: any) => {
  console.log("Data to send", contactPerson);

  try {
    const response = await fetch("http://localhost:4000/api/contact/add-contact", {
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
