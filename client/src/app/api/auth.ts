//Admin login
import { API_URL } from '../config';

export const adminLog = async (user: { email: string; password: string }) => {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: user.email,
        password: user.password,
      }),
      credentials: "include",
    });

    if (!response.ok) {
      const errorData = await response.json();
      return { error: errorData.message || "Login failed" };
    }

    const result = await response.json();
    console.log("Respuesta de la API:", result);

    if (result.accessToken) {
      sessionStorage.setItem("accessToken", result.accessToken);
    } else {
      console.warn("accessToken not defined in the answer");
    }

    return {
      ok: true,
      accessToken: result.accessToken,
      role: result.role,
      message: "Aanmelden gelukt als " + result.role,
    };
  } catch (error) {
    console.error("Error:", error);
    return { ok: false, error: "Er ging iets mis, probeer het later opnieuw." };
  }
};

export const refreshAccessToken = async () => {
  try {
    const response = await fetch(`${API_URL}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });

    if (!response.ok) {
      console.log("Failed to refresh token");
      return null;
    }

    const data = await response.json();
    sessionStorage.setItem("accessToken", data.accessToken);
    return data.accessToken;
  } catch (error) {
    console.log("Error while refreshing access token", error);
    return null;
  }
};

export const logout = async () => {
  try {
    const response = await fetch(`${API_URL}/auth/logout`, {
      method: "POST",
      credentials: "include",
    });

    const data = await response.json();

    if (response.ok) {
      console.log(data.message, "Logged out!");
      return { ok: true, message: data.message };
    } else {
      console.error(data.message);
      return { ok: false, message: data.message };
    }
  } catch (error) {
    console.error("Error logging out.");
    return { ok: false, message: "Error logging out." };
  }
};
