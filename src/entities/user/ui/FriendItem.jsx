import "./FriendItem.css"
import { Button } from "@/shared/ui";

export function FriendItem({ name, handleDelete }) {
    return (
        <div className="friend-item">
            <p>{name}</p>
            <Button
                text={"Delete"}
                handleClick={ handleDelete }
            />
        </div>
    )
}