export const createCoach = async (coachData: any) => {
    try {
        console.log("Enviando coachData:", JSON.stringify(coachData, null, 2));

        const response = await fetch("http://localhost:4000/coaches/add", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(coachData),
            credentials: 'include',
        });

        console.log("Response status:", response.status);

        const responseText = await response.text();
        console.log("Cuerpo de la respuesta:", responseText);

        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${responseText}`);
        }

        const result = JSON.parse(responseText);
        console.log("Coach creado:", result);
        return result.id;
    } catch (error) {
        console.error("Error en createCoach:", error);
        throw error;
    }
};
