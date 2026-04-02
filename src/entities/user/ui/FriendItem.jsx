import "./FriendItem.css"
import { Button } from "@/shared/ui";

export function FriendItem({ handleDelete }) {
    return (
        <div className="friend-item">
            <p>Friend Name</p>
            <Button
                text={"Delete"}
                handleClick={ handleDelete }
            />
        </div>
    )
}