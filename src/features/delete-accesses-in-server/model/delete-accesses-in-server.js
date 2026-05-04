import { fetchWithToken } from "@/shared/lib"

export const deleteAccessesInServer = async (token, docId) => {
    try {
        const response = await fetchWithToken(
            token, "/access/delete", "POST",
            JSON.stringify({document_id: docId})
        )
        return response
    } catch (err) {
        throw err
    }
}
