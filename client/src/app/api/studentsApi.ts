//API create
export const createStudent = async (studentData: any) => {
    console.log("Data to send:", studentData);  // Verify that the sent data is accurated

    try {
        const response = await fetch ('http://localhost:4000/students/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(studentData)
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

//TODO: API get
//TODO: API update
//TODO: API delete