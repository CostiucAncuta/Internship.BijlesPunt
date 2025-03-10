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
            sessionStorage.setItem('accessToken', result.accessToken);
            sessionStorage.setItem('refreshToken', result.refreshToken)
            return { ok: true, message: "Aanmelden gelukt als admin", accessToken: result.accessToken }
        } else {
            console.log("Toegang geweigerd. Gebruiker is geen admin.")
            return { ok: false, error: "Toegang geweigerd. Allen admins zijn toegestaan."}
        }
    } catch (error) {
        console.error('Error:', error);
        return { ok: false, error: "Er ging iets mis, probeer het later opnieuw." };
    }
};

const getCookie = (name: string): string | null => {
    const value = `; ${document.cookie}`; // Asegúrate de agregar un `;` al principio para manejar cookies al principio.
    const parts: string[] = value.split(`; ${name}=`); // Dividimos por el nombre de la cookie
  
    if (parts.length === 2) {
      return parts[1].split(';')[0]; // Devuelve el valor de la cookie
    }
  
    return null; // Si no encontramos la cookie, retornamos null
  };
  
export const refreshAccessToken = async () => {
    const refreshToken = getCookie("refreshToken");
    
    if (!refreshToken) {
      console.log("No refresh token found");
      return null;
    }
  
    try {
      const response = await fetch("http://localhost:4000/auth/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      });
  
      if (response.ok) {
        const data = await response.json();
        sessionStorage.setItem("accessToken", data.accessToken); 
        return data.accessToken; 
      } else {
        console.log("Failed to refresh token");
        return null;
      }
    } catch (error) {
      console.log("Error while refreshing access token", error);
      return null; 
    }
  };
  