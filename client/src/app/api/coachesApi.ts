export const createCoach = async (coachData: any) => {
    try{
        const response = await fetch("http://localhost:4000/coaches/add", {
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(coachData),
            // credentials: 'include',
        })

        if (response.ok) {
            const result = await response.json();
            return result.id;
        } else {
            throw new Error("Error with the API response")
        }
    } catch (error) {
        console.log(error);
    }
}