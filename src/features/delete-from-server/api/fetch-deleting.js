export const fetchDeleting = async (token, docId) => {
    try {
        const response = await fetch(import.meta.env.VITE_API_URL + "/delete", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({document_id: docId})
        })

        if (!response.ok) {
            const respTxt = await response.text()
            throw new Error(respTxt)
        }
        return response.text()
    } catch (err) {
        throw err
    }
}