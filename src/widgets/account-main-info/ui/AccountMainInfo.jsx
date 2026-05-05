import "./AccountMainInfo.css"
import { getUserEmail, getUserName, getUserToken } from "@/entities/user";
import { deleteAuthToken } from "@/features/delete-auth-token";
import { deleteUserFromServer } from "@/features/delete-user-from-server";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import IconLogout from "@/shared/assets/icons/logout.svg?react"
import IconSettings from "@/shared/assets/icons/settings.svg?react"
import { useState } from "react";
import { Button, Popup } from "@/shared/ui";
import { changeUsername } from "@/features/change-username";
import { changeEmail } from "@/features/change-email";
import { changePassword } from "@/features/change-password";

export function AccountMainInfo() {
    const token = useSelector(getUserToken)
    const navigation = useNavigate()
    const [settingsPopup, setSettingsPopup] = useState(false)
    const [newName, setNewName] = useState("")
    const [newEmail, setNewEmail] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const dispatch = useDispatch()
    
    const handleLogOut = () => {
        deleteAuthToken()
        navigation("/login")
    } 

    const handleChangeName = () => {
        dispatch(changeUsername({token: token, newName: newName}))
    }

    const handleChangeEmail = () => {
        dispatch(changeEmail({token: token, newEmail: newEmail}))
    }

    const handleChangePassword = () => {
        changePassword(token, newPassword)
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
                                <input onChange={ (e) => setNewName(e.target.value) }/>
                                <Button
                                    text="Change the name"
                                    handleClick={ () => {
                                        handleChangeName()
                                        setSettingsPopup(false)
                                    }}
                                />
                                <input onChange={ (e) => setNewEmail(e.target.value) }/>
                                <Button
                                    text="Change the e-mail"
                                    handleClick={ () => {
                                        handleChangeEmail()
                                        setSettingsPopup(false)
                                    }}
                                />
                                <input onChange={ (e) => setNewPassword(e.target.value) }/>
                                <Button
                                    text="Change the password"
                                    handleClick={ () => {
                                        handleChangePassword()
                                        setSettingsPopup(false)
                                    }}
                                />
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
