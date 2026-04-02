import { getUserEmail, getUserName } from "@/entities/user";
import { useSelector } from "react-redux";

export function AccountMainInfo() {
    return (
        <div className="account-main-info">
            <h1>{useSelector(getUserName)}</h1>
            <p>{useSelector(getUserEmail)}</p>
        </div>
    )
}