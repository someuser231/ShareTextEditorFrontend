export const fetchToken = async (name, password) => {
    const response = await fetch(import.meta.env.VITE_API_URL + "/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({name: name, password: password})
    })

    return response.text()
}