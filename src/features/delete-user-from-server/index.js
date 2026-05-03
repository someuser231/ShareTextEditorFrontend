import { fetchWithToken } from "@/shared/lib"

export const deleteUserFromServer = async (token) => {
    try {
        const response = await fetchWithToken(
            token, "/delete/user", "DELETE",
        )
        return response
    } catch (err) {
        throw err
    }
}
