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
            sessionStorage.setItem('token', result.accessToken);
            return { ok: true, message: "Aanmelden gelukt als admin", accessToken: result.token }
        } else {
            console.log("Toegang geweigerd. Gebruiker is geen admin.")
            return { ok: false, error: "Toegang geweigerd. Allen admins zijn toegestaan."}
        }
    } catch (error) {
        console.error('Error:', error);
        return { ok: false, error: "Er ging iets mis, probeer het later opnieuw." };
    }
};

// auth.ts o authApi.ts (este archivo puede llamarse como prefieras)
export const refreshAccessToken = async () => {
    const refreshToken = sessionStorage.getItem("refreshToken");
    
    if (!refreshToken) {
      console.log("No refresh token found");
      return null; // Si no hay refresh token, retornamos null
    }
  
    try {
      const response = await fetch("http://localhost:4000/auth/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      });
  
      if (response.ok) {
        const data = await response.json();
        sessionStorage.setItem("accessToken", data.accessToken); // Guardamos el nuevo access token
        return data.accessToken; // Retornamos el nuevo token de acceso
      } else {
        console.log("Failed to refresh token");
        return null; // Si falla la renovación del token, retornamos null
      }
    } catch (error) {
      console.log("Error while refreshing access token", error);
      return null; // Si ocurre un error en la solicitud, retornamos null
    }
  };
  