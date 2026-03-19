import { fetchToken } from "../api/fetchToken"

export const registerByEmail = async (email, name, password) => {
    const response = await fetchToken(email, name, password)
    if (response) {
        localStorage.setItem("token", response)
    }
}