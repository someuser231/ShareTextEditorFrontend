import "./Account.css"
import { useSelector } from "react-redux"
import { Navigate } from "react-router"
import { getUserEmail, getUserName, getUserToken } from "@/entities/user"

export function Account() {
    try {
        const token = useSelector(getUserToken)
        if (token == "") throw new Error("Token is empty")
    } catch (err) {
        console.error(err)
        return (
            <Navigate to={"/login"} replace />
        )
    }

    return (
        <div id="root-account">
            <div id="account-data">
                <h1>{useSelector(getUserName)}</h1>
                <p>{useSelector(getUserEmail)}</p>
            </div>
            <div id="files">
            </div>
        </div>
    )
}