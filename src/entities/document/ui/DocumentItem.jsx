import "./DocumentItem.css"
import { Button } from "@/shared/ui";

export function DocumentItem({ handleClick, handleDelete }) {
    return (
        <div
            className="document-item"
            onClick={ handleClick }
        >
            <p>Document Name</p>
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