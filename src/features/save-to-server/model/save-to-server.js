import { checkAuthTokent } from "@/shared/lib"

export const saveToServer = async (docName, docType, docBody) => {
    const token = checkAuthTokent()

    const blob = new Blob([docBody], { type: docType })

    const reader = new FileReader()

    reader.readAsDataURL(blob)

    return new Promise((resolve, reject) => {
        try {
            reader.onloadend = async () => {
            const base64 = reader.result.split(",")[1]
            
            const response = await fetch(import.meta.env.VITE_API_URL + "/save", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({document_name: docName, document_body: base64})
            })
            resolve(response)
            }
        }
        catch (err) {
            reject(err)
        }
    })
}