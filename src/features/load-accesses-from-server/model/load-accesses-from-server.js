import { fetchWithToken } from "@/shared/lib"

export const loadAccessesFromServer = async (token, docId) => {
    try {
        const response = await fetchWithToken(
            token, "/access/get", "POST",
            JSON.stringify({document_id: docId})
        )
        return response
    } catch (err) {
        throw err
    }
}
