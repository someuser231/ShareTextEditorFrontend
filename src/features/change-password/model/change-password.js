import { fetchWithToken } from "@/shared/lib"

export const changePassword = async (token, password) => {
    try {
        const response = await fetchWithToken(
            token, "/user/changepassword", "POST",
            JSON.stringify({password:password})
        )
    } catch (err) {
        throw err
    }
}
