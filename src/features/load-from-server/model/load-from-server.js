import { checkAuthTokent } from "@/shared/lib"

export const loadFromServer = async (docName) => {
    const token = checkAuthTokent()

    try {
        const response = await fetch(import.meta.env.VITE_API_URL + "/load", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({document_name: docName})
        })
        const data = await response.json()

        const binaryData = atob(data.document_body)
        const bytes = Uint8Array.from(binaryData, (value)=>value.charCodeAt(0))
        const decBody = new TextDecoder().decode(bytes)
        return decBody
    }
    catch (err) {
        throw new Error(err)
    }
}