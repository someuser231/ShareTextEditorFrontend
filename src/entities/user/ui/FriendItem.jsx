import "./FriendItem.css"
import IconTrash from "@/shared/assets/icons/trash.svg?react"
import IconCross from "@/shared/assets/icons/cross.svg?react"
import IconOk from "@/shared/assets/icons/ok.svg?react"

export function FriendItem({ name, handleDelete, handleAccept, showAccept }) {
    return (
        <div className="friend-item">
            <p>{name}</p>
            {
                showAccept && (
                    <div className="accept-buttons-container">
                        <IconOk
                            className="action-icon icon-ok"
                            onClick={ handleAccept }
                        />
                        <IconCross
                            className="action-icon icon-cross"
                            onClick={ handleDelete }
                        />
                    </div>
                ) || (
                    <IconTrash
                        className="action-icon icon-trash"
                        onClick= { handleDelete }
                    />
                )
            }
        </div>
    )
}
