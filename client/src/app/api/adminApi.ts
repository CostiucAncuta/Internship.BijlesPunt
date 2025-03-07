//Admin login
export const adminLog = async (user: { email: string, password: string }) => {
    try {
        const response = await fetch('http://localhost:4000/admin/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: user.email,  
                password: user.password,
            }),
            credentials: 'include',
        });

        if (!response.ok) {
            const errorData = await response.json();
            return { error: errorData.message || "Login failed" };
        }

        const result = await response.json();

        if (result.role === 'ADMIN') {
            console.log("Aanmelden gelukt. Gebruiker is admin.");
            localStorage.setItem('token', result.token);
            return { ok: true, message: "Aanmelden gelukt als admin", token: result.token }
        } else {
            console.log("Toegang geweigerd. Gebruiker is geen admin.")
            return { ok: false, error: "Toegang geweigerd. Allen admins zijn toegestaan."}
        }
    } catch (error) {
        console.error('Error:', error);
        return { ok: false, error: "Er ging iets mis, probeer het later opnieuw." };
    }
};
