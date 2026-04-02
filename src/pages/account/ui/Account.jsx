import "./Account.css"
import { useSelector } from "react-redux"
import { Navigate } from "react-router"
import { getUserToken } from "@/entities/user"
import { AccountMainInfo } from "@/widgets/account-main-info"
import { AccountFriendsList } from "@/widgets/account-friends-list"
import { AccountDocumentsList } from "@/widgets/account-documents-list"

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
        <div className="root-account">
            <div className="account-sidebar">
                <AccountMainInfo/>
                <hr/>
                <div className="account-friends">
                    <AccountFriendsList/>
                </div>
            </div>
            <div className="account-docs">
                <AccountDocumentsList/>
            </div>
        </div>
    )
}