export const fetchWithoutToken = async (endpoint, fetchMethod, fetchBody) => {
    try {
        const response = await fetch(import.meta.env.VITE_API_URL + endpoint, {
            method: fetchMethod,
            headers: {
                "Content-Type": "application/json",
            },
            body: fetchBody,
        })
        
        if (!response.ok) {
            const respTxt = await response.text()
            throw new Error(respTxt)
        }

        return response.json()
    } catch (err) {
        throw err
    }
}