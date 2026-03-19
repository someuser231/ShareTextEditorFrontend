export const checkAuthTokent = () => {
    const token = localStorage.getItem("token")
    if (token == null) throw new Error("There is no auth token")
    return token
}