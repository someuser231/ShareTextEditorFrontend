import { useSelector } from "react-redux"
import { fetchToken } from "../api/fetch-token"
import { getUserName } from "@/entities/user"

export const authByCredentials = async (name, password) => {
    const response = await fetchToken(name, password)
    if (response) {
        localStorage.setItem("token", response)
    }
}