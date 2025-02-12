//API create
export const createContactPerson = async (
  contactPersonData: any,
  studentAddress?: any
) => {
  console.log("Data to send", contactPersonData);
  const body = studentAddress
    ? { ...contactPersonData, ...studentAddress }
    : contactPersonData;
  try {
    const response = await fetch("http://localhost:4000/contact/add-contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    console.log("API response:", response);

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
