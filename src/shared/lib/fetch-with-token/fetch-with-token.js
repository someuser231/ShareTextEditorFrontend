export const fetchWithToken = async (token, endpoint, fetchMethod, fetchBody) => {
    try {
        if (!token) {
            throw new Error("The token is empty")
        }

        const response = await fetch(import.meta.env.VITE_API_URL + endpoint, {
            method: fetchMethod,
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: fetchBody
        })

        if (!response.ok) {
            const respTxt = await response.text()
            throw new Error(respTxt)
        }

        const clone = response.clone()
        const text = await clone.text()
        
        try {
            const json = await response.json()
            return json
        } catch (err) {
            return text
        }
    } catch (err) {
        throw err
    }
}