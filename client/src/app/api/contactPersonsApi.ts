//API create
export const createContactPerson = async (contactPersonData: any) => {
    console.log("Data to send", contactPersonData);

    try {
        const response = await fetch ('http://localhost:4000/contact/add-contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(contactPersonData)
        })

        console.log("API response:", response);

        if (response.ok) {
            alert("Registration complete!");
            const result = await response.json();
            return result;
        } else {
            throw new Error("Error with the API response");
        }
        
    } catch (error) {
        console.log(error);
    }
}