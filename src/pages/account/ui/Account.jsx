import { checkAuthTokent } from "@/shared/lib"
import "./Account.css"
import { Navigate } from "react-router"

export function Account() {
    try {
        checkAuthTokent()
    } catch (err) {
        return (
            <Navigate to={"/login"} replace />
        )
    }


    return (
        <div id="root-account">
            <div id="account-data">
                <h1>UserName</h1>
                <p>Email</p>
            </div>
            <div id="files">
            </div>
        </div>
    )
}