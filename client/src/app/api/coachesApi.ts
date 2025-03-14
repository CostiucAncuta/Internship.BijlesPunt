import { refreshAccessToken } from "./auth";
export const createCoach = async (coachData: any) => {
    let accessToken = sessionStorage.getItem("accessToken");

    try {
        console.log("Enviando coachData:", JSON.stringify(coachData, null, 2));

        const response = await fetch("http://localhost:4000/coaches/add", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}`
            },
            body: JSON.stringify(coachData),
            credentials: 'include',
        });

        if (response.status === 401) {
            const newToken = await refreshAccessToken();
            if (newToken) {
              return createCoach(coachData);
            }
            return { error: "Sessie verlopen, log opnieuw in."}
          }      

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
