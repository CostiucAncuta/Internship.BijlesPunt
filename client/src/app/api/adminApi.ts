//Admin login
export const adminLog = async (admin: { email: string, password: string }) => {
    try {
        const response = await fetch('http://localhost:4000/admin/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: admin.email,  
                password: admin.password,
            }),
            credentials: 'include',
        });

        if (!response.ok) {
            return { error: "Login failed" };
        }

        const result = await response.json();

        // Aquí puedes manejar el resultado, por ejemplo, almacenar el token en localStorage o en el estado
        return result;
    } catch (error) {
        console.error('Error:', error);
    }
};
