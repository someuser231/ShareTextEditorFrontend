import { fetchWithToken } from "@/shared/lib";

export const loadAllDocsFromServer = async (token) => {
    try {
        const response = await fetchWithToken(token, "/getdocs", "GET")

        return response
    } catch (err) {
        return err
    }
}