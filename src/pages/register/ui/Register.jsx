import { Navigate } from "react-router"
import { useSelector } from "react-redux"
import { getUserToken } from "@/entities/user"
import { RegisterForm } from "@/widgets/register-form"

export function Register() {
    const token = useSelector(getUserToken)
    if (token) return <Navigate to="/account" replace/>

    return <RegisterForm/>
}