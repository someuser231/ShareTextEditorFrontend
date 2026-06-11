import { Navigate } from "react-router"
import { useSelector } from "react-redux"
import { getUserToken } from "@/entities/user"
import { LoginForm } from "@/widgets/login-form"

export function Login() {
    const token = useSelector(getUserToken)
    if (token) return <Navigate to="/account" replace/>

    return <LoginForm/>
}