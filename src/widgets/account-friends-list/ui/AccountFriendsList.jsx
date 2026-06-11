import "./AccountFriendsList.css"
import { deleteFriendFromServer } from "@/features/delete-friend-from-server"
import { FriendItem, getUserToken } from "@/entities/user"
import { loadAllFriendsFromServer } from "@/features/load-all-friends-from-server"
import { Button, Popup } from "@/shared/ui"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { makeFriend } from "@/features/make-friend"
import { acceptFriend } from "@/features/accept-friend"
import IconPlus from "@/shared/assets/icons/plus.svg?react"
import { getFriendsState } from "@/entities/friends"

export function AccountFriendsList() {
    const token   = useSelector(getUserToken)
    const friends = useSelector(getFriendsState)
    const dispatch = useDispatch()

    const [makeFriendPopup, setMakeFriendPopup]     = useState(false)
    const [inputFriendName, setInputFriendName]     = useState("")

    const handleLoadFriends = () => {
        dispatch(loadAllFriendsFromServer({ token }))
    }

    const handleDeleteFriend = async (friendId) => {
        await deleteFriendFromServer(token, friendId)
        handleLoadFriends()
    }

    const handleMakeFriend = async () => {
        await makeFriend(token, inputFriendName)
        handleLoadFriends()
    }

    const handleAcceptFriend = async (friendId) => {
        await acceptFriend(token, friendId)
        handleLoadFriends()
    }

    useEffect(() => { handleLoadFriends() }, [])

    const requests = friends.filter(f => f.friendship_status === 1 && !f.owner_is_initiator)
    const accepted = friends.filter(f => f.friendship_status === 2)

    return (
        <div className="account-friends-list">
            {makeFriendPopup && (
                <Popup
                    handleClose={ () => setMakeFriendPopup(false) }
                    content={
                        <div className="popup-body">
                            <h3>Add friend</h3>
                            <div className="field">
                                <label>Username</label>
                                <input
                                    placeholder="Enter username…"
                                    onChange={ (e) => setInputFriendName(e.target.value) }
                                />
                            </div>
                            <div className="popup-buttons">
                                <Button text="Cancel"       variant="ghost"   handleClick={ () => setMakeFriendPopup(false) }/>
                                <Button text="Send request" variant="primary" handleClick={ () => { handleMakeFriend(); setMakeFriendPopup(false) } }/>
                            </div>
                        </div>
                    }
                />
            )}

            <div className="friends-header">
                <span className="friends-title">Friends</span>
                <button className="friends-add-btn" onClick={ () => setMakeFriendPopup(true) }>
                    <IconPlus width="14px" height="14px"/>
                </button>
            </div>

            <div className="friends-scroll">
                {requests.length > 0 && (
                    <>
                        <p className="friends-section-label">Requests</p>
                        {requests.map( (friend) => (
                            <FriendItem
                                key={friend.id}
                                name={friend.name}
                                handleDelete={ () => handleDeleteFriend(friend.id) }
                                handleAccept={ () => handleAcceptFriend(friend.id) }
                                showAccept={true}
                            />
                        ))}
                    </>
                )}

                {accepted.length > 0 && (
                    <>
                        <p className="friends-section-label">All friends</p>
                        {accepted.map( (friend) => (
                            <FriendItem
                                key={friend.id}
                                name={friend.name}
                                handleDelete={ () => handleDeleteFriend(friend.id) }
                                handleAccept={ () => handleAcceptFriend(friend.id) }
                                showAccept={false}
                            />
                        ))}
                    </>
                )}

                {requests.length === 0 && accepted.length === 0 && (
                    <p className="friends-empty">No friends yet</p>
                )}
            </div>
        </div>
    )
}
