import { fetchWithToken } from "@/shared/lib"

export const acceptFriend = async (token, id) => {
    try {
        const response = await fetchWithToken(
            token, "/friend/accept", "POST",
            JSON.stringify({ id: id })
        )
        
        return response
    } catch (err) {
        throw err
    }
}
