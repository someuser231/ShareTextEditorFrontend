export const fetchDocument = async (token, docName, docBody) => {
    try {
        const response = await fetch(import.meta.env.VITE_API_URL + "/save", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({document_name: docName, document_body: docBody})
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