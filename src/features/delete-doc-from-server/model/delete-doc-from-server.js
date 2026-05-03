import { fetchWithToken } from "@/shared/lib"

export const deleteFromServer = async (token, docId) => {
    try {
        const response = await fetchWithToken(
            token, "/delete/doc", "DELETE",
            JSON.stringify({id: docId})
        )
        return response
    } catch (err) {
        throw err
    }
}
