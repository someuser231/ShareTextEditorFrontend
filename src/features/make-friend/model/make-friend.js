import { fetchWithToken } from "@/shared/lib"

export const makeFriend = async (token, friendName) => {
    try {
        const response = await fetchWithToken(
            token, "/friend/make", "POST",
            JSON.stringify({name: friendName})
        )
        
        return response
    } catch (err) {
        throw err
    }
}