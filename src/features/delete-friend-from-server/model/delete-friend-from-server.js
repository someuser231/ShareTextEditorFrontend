import { fetchWithToken } from "@/shared/lib"

export const deleteFriendFromServer = async (token, friendId) => {
    try {
        const response = await fetchWithToken(
            token, "/friend/delete", "DELETE",
            JSON.stringify({ id: friendId})
        )
        
        return response
    } catch (err) {
        throw err
    }
}