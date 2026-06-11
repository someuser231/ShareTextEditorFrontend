import "./AccountMainInfo.css"
import { getUserEmail, getUserName, getUserToken } from "@/entities/user"
import { deleteAuthToken } from "@/features/delete-auth-token"
import { deleteUserFromServer } from "@/features/delete-user-from-server"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router"
import IconLogout from "@/shared/assets/icons/logout.svg?react"
import IconSettings from "@/shared/assets/icons/settings.svg?react"
import { useState } from "react"
import { Button, Popup } from "@/shared/ui"
import { changeUsername } from "@/features/change-username"
import { changeEmail } from "@/features/change-email"
import { changePassword } from "@/features/change-password"

export function AccountMainInfo() {
    const token    = useSelector(getUserToken)
    const name     = useSelector(getUserName)
    const email    = useSelector(getUserEmail)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const [settingsPopup, setSettingsPopup] = useState(false)
    const [newName, setNewName]         = useState("")
    const [newEmail, setNewEmail]       = useState("")
    const [newPassword, setNewPassword] = useState("")

    const handleLogOut = () => {
        dispatch(deleteAuthToken())
        navigate("/login")
    }

    const handleChangeName = () => {
        dispatch(changeUsername({ token, newName }))
    }

    const handleChangeEmail = () => {
        dispatch(changeEmail({ token, newEmail }))
    }

    const handleChangePassword = () => {
        changePassword(token, newPassword)
    }

    const handleDeleteAccount = () => {
        deleteUserFromServer(token)
        navigate("/login")
    }

    const initials = name ? name.slice(0, 2).toUpperCase() : "?"

    return (
        <div className="account-main-info">
            {settingsPopup && (
                <Popup
                    handleClose={ () => setSettingsPopup(false) }
                    content={
                        <div className="popup-body">
                            <h3>Settings</h3>

                            <div className="field">
                                <label>New username</label>
                                <input placeholder="Enter new username…" onChange={ (e) => setNewName(e.target.value) }/>
                            </div>
                            <Button
                                text="Change username"
                                variant="secondary"
                                handleClick={ () => { handleChangeName(); setSettingsPopup(false) } }
                            />

                            <hr/>

                            <div className="field">
                                <label>New email</label>
                                <input placeholder="Enter new email…" onChange={ (e) => setNewEmail(e.target.value) }/>
                            </div>
                            <Button
                                text="Change email"
                                variant="secondary"
                                handleClick={ () => { handleChangeEmail(); setSettingsPopup(false) } }
                            />

                            <hr/>

                            <div className="field">
                                <label>New password</label>
                                <input type="password" placeholder="Enter new password…" onChange={ (e) => setNewPassword(e.target.value) }/>
                            </div>
                            <Button
                                text="Change password"
                                variant="secondary"
                                handleClick={ () => { handleChangePassword(); setSettingsPopup(false) } }
                            />

                            <hr/>

                            <Button
                                text="Delete account"
                                variant="danger"
                                handleClick={ () => { handleDeleteAccount(); setSettingsPopup(false) } }
                            />
                        </div>
                    }
                />
            )}

            <div className="sidebar-brand">
                <span>Share</span><span>Text</span>
            </div>

            <div className="user-profile">
                <div className="user-avatar">{initials}</div>
                <div className="user-info">
                    <p className="user-name">{name}</p>
                    <p className="user-email">{email}</p>
                </div>
            </div>

            <div className="profile-actions">
                <button className="profile-action-btn" onClick={ () => setSettingsPopup(true) }>
                    <IconSettings/>
                    Settings
                </button>
                <button className="profile-action-btn profile-action-btn--danger" onClick={ handleLogOut }>
                    <IconLogout/>
                    Sign out
                </button>
            </div>
        </div>
    )
}
