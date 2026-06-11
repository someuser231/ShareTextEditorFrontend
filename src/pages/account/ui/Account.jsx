import "./Account.css"
import { useSelector } from "react-redux"
import { Navigate } from "react-router"
import { getUserToken } from "@/entities/user"
import { AccountMainInfo } from "@/widgets/account-main-info"
import { AccountFriendsList } from "@/widgets/account-friends-list"
import { AccountDocumentsList } from "@/widgets/account-documents-list"

export function Account() {
    const token = useSelector(getUserToken)

    if (!token) {
        return <Navigate to={"/login"} replace />
    }

    return (
        <div className="root-account">
            <div className="account-sidebar">
                <AccountMainInfo/>
                <AccountFriendsList/>
            </div>
            <div className="account-docs">
                <AccountDocumentsList/>
            </div>
        </div>
    )
}