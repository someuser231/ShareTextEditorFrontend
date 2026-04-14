import "./AccountFriendsList.css"
import { deleteFriendFromServer } from "@/features/delete-friend-from-server";
import { FriendItem, getUserToken } from "@/entities/user";
import { loadAllFriendsFromServer } from "@/features/load-all-friends-from-server";
import { Button } from "@/shared/ui";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { makeFriend } from "@/features/make-friend";

export function AccountFriendsList() {
    const token = useSelector(getUserToken)
    const [friends, setFriends] = useState([])

    const handleLoadFriends = async () => {
        const response = await loadAllFriendsFromServer(token)
        setFriends(response != null ? response : [])
    }

    const handleDeleteFriend = async (friendId) => {
        await deleteFriendFromServer(token, friendId)
        handleLoadFriends()
    }

    const handleMakeFriend = async () => {
        const friendName = prompt("Input a friend name:")
        await makeFriend(token, friendName)
        handleLoadFriends()
    }

    useEffect(() => {
        handleLoadFriends()
    }, [])

    return (
        <div className="account-friends-list">
            <Button
                text={"Add a friend"}
                handleClick={ handleMakeFriend }
            />
            <div className="friends-list">
                {
                    friends.map( (friend) => (
                        <FriendItem
                            key={friend.id}
                            name={friend.name}
                            handleDelete={ () => handleDeleteFriend(friend.id) }
                        />
                    ))
                }
            </div>
        </div>
    )
}