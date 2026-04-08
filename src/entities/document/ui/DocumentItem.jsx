import "./DocumentItem.css"
import { Button } from "@/shared/ui";

export function DocumentItem({ name, handleClick, handleDelete }) {
    return (
        <div
            className="document-item"
            onClick={ handleClick }
        >
            <p>{name}</p>
            <Button
                text={"Delete"}
                handleClick={ (e) => {
                    e.stopPropagation()
                    handleDelete()
                } }
            />
        </div>
    )
}