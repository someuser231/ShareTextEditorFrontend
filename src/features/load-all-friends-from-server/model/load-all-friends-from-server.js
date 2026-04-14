import { fetchWithToken } from "@/shared/lib"

export const loadAllFriendsFromServer = async (token) => {
    try {
        const response = await fetchWithToken(token, "/friend/get", "GET")

        return response
    } catch (err) {
        throw err
    }
}