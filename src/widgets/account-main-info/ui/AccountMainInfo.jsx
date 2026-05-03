import "./AccountMainInfo.css"
import { getUserEmail, getUserName, getUserToken } from "@/entities/user";
import { deleteAuthToken } from "@/features/delete-auth-token";
import { deleteUserFromServer } from "@/features/delete-user-from-server";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import IconLogout from "@/shared/assets/icons/logout.svg?react"
import IconSettings from "@/shared/assets/icons/settings.svg?react"
import { useState } from "react";
import { Button, Popup } from "@/shared/ui";

export function AccountMainInfo() {
    const token = useSelector(getUserToken)
    const navigation = useNavigate()
    const [settingsPopup, setSettingsPopup] = useState(false)
    
    const handleLogOut = () => {
        deleteAuthToken()
        navigation("/login")
    } 

    const handleDeleteAccount = () => {
        deleteUserFromServer(token)
        navigation("/login")
    }

    return (
        <div className="account-main-info">
            {
                settingsPopup && (
                    <Popup
                        handleClose={ () => setSettingsPopup(false) }
                        content={
                            <div className="popup-settings">
                                <Button
                                    text="Delete the account"
                                    handleClick={ () => {handleDeleteAccount(); setSettingsPopup(false)} }
                                />
                            </div>
                        }
                    />
                )
            }
            <p className="user-name">{useSelector(getUserName)}</p>
            <p>{useSelector(getUserEmail)}</p>
            <div className="buttons-container">
                <IconSettings
                    className="action-icon"
                    onClick={ () => setSettingsPopup(true) }
                />
                <IconLogout
                    className="action-icon"
                    onClick={ handleLogOut }
                />
            </div>
        </div>
    )
}
