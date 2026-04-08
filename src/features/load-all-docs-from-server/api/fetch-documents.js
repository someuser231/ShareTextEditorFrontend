export const fetchDocuments = async (token) => {
    try {
        const response = await fetch(import.meta.env.VITE_API_URL + "/getdocs", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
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