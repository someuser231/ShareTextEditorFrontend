import { fetchWithToken } from "@/shared/lib"

export const setAccessesInServer = async (token, accesses) => {
    try {
        const response = await fetchWithToken(
            token, "/access/set", "POST",
            JSON.stringify(accesses)
        )

        return response
    } catch (err) {
        throw err
    }
}
