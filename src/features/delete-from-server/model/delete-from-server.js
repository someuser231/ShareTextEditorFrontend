import { fetchDeleting } from "../api/fetch-deleting"

export const deleteFromServer = async (token, docId) => {
    try {
        const response = await fetchDeleting(token, docId)
    } catch (err) {
        throw err
    }
}