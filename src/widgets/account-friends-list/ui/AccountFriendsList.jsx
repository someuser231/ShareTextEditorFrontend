import "./AccountFriendsList.css"
import { deleteFriendFromServer } from "@/features/delete-friend-from-server";
import { FriendItem, getUserToken } from "@/entities/user";
import { loadAllFriendsFromServer } from "@/features/load-all-friends-from-server";
import { Button, Popup } from "@/shared/ui";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { makeFriend } from "@/features/make-friend";
import { acceptFriend } from "@/features/accept-friend";
import IconPlus from "@/shared/assets/icons/plus.svg?react"
import { getFriendsState } from "@/entities/friends";

export function AccountFriendsList() {
    const token = useSelector(getUserToken)
    const friends = useSelector(getFriendsState)
    const [makeFriendPopup, setMakeFriendPopup] = useState(false)
    const [inputFriendName, setInputFriendName] = useState("")
    const dispatch = useDispatch()

    const handleLoadFriends = async () => {
        dispatch(loadAllFriendsFromServer({ token: token }))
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

    useEffect(() => {
        handleLoadFriends()
    }, [])

    return (
        <div className="account-friends-list">
            {
                makeFriendPopup && (
                    <Popup
                        handleClose={ () => setMakeFriendPopup(false) }
                        content={
                            <div className="popup-friend">
                                <input onChange={ (e) => setInputFriendName(e.target.value) }/>
                                <div className="popup-buttons">
                                    <Button
                                        text="Cancel"
                                        handleClick={ () => setMakeFriendPopup(false) }
                                    />
                                    <Button
                                        text="Make"
                                        handleClick={ () => { handleMakeFriend(); setMakeFriendPopup(false) } }
                                    />
                                </div>
                            </div>
                        }
                    />
                )
            }
            <div className="button-container">
                <Button
                    text={"Add a friend"}
                    icon={<IconPlus
                        width="32px"
                        height="32px"
                        style={{marginRight:"10px"}}
                    />}
                    handleClick={ () => setMakeFriendPopup(true) }
                />
            </div>
            {
                friends.find(f => f.friendship_status === 1) && (
                    <p>Requests</p>
                )
            }
            <div className="requests-list">
                {
                    friends.map( (friend) => (
                        friend.friendship_status == 1 && !friend.owner_is_initiator ?
                        <FriendItem
                            key={friend.id}
                            name={friend.name}
                            handleDelete={ () => handleDeleteFriend(friend.id) }
                            handleAccept={ () => handleAcceptFriend(friend.id) }
                            showAccept={true}
                        /> : null
                    ))

                }
            </div>
            {
                friends.find(f => f.friendship_status === 2) && (
                    <p>Friends</p>
                )
            }

            <div className="friends-list">
                {
                    friends.map( (friend) => (
                        friend.friendship_status == 2 ?
                        <FriendItem
                            key={friend.id}
                            name={friend.name}
                            handleDelete={ () => handleDeleteFriend(friend.id) }
                            handleAccept={ () => handleAcceptFriend(friend.id) }
                            showAccept={false}
                        /> : null
                    ))
                }
            </div>
        </div>
    )
}
