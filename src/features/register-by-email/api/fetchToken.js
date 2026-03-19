export const fetchToken = async (email, name, password) => {
    const response = await fetch(import.meta.env.VITE_API_URL + "/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({name: name, email: email, password: password})
    })
    return response
}