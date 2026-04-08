import { fetchDocuments } from "../api/fetch-documents";

export const loadAllDocsFromServer = async (token) => {
    try {
        if (!token) {
            throw new Error("Token is empty")
        }

        const response = await fetchDocuments(token)

        console.log(response)

        return response
    } catch (err) {
        return err
    }
}