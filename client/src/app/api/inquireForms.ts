import { API_URL } from "../config";

export const contactUsForm = async (contactForm: any) => {
    try {
        const response = await fetch (`${API_URL}/contact-form`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(contactForm)
        });

        if (response.ok) {
            const result = await response.json();
            return result;
        }
        
    } catch (error) {
        console.error("Error sending contact us form.")
        throw error;
    }
}