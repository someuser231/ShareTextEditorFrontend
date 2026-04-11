export const fetchDocument = async (token, docId, docName, reqPatchId) => {
    try {
        const response = await fetch(import.meta.env.VITE_API_URL + "/load", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({document_id: docId, document_name: docName, required_patch_id: reqPatchId})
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