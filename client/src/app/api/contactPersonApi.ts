//API create
export const createContactPerson = async (contactPersonData: any) => {
  console.log("Data to send:", contactPersonData);

  try {
    const response = await fetch("http://localhost:4000/contact/addcontact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contactPersonData),
    });

    console.log("API response:", response);

    if (!response.ok) {
      throw new Error("Error with the API response");
    }
    const result = await response.json();
    return result;
  } catch (error) {
    console.log(error);
  }
};

// API get
export const getContactPersons = async () => {
  try {
    const response = await fetch("http://localhost:4000/contact/getcontacts");
    if (!response.ok) {
      throw new Error("Error fetching contact persons");
    }
    return await response.json();
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// API update
export const updateContactPerson = async (id: any, contactPersonData: any) => {
  try {
    const response = await fetch(
      `http://localhost:4000/contact/updatecontact/${id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactPersonData),
      }
    );

    if (!response.ok) {
      throw new Error("Error updating contact person");
    }
    return await response.json();
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// API delete
export const deleteContactPerson = async (id: any) => {
  try {
    const response = await fetch(
      `http://localhost:4000/contact/deletecontact/${id}`,
      {
        method: "DELETE",
      }
    );

    if (!response.ok) {
      throw new Error("Error deleting contact person");
    }
    return true;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
