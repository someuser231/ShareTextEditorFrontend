import "./DocumentItem.css"
import IconTrash from "@/shared/assets/icons/trash.svg?react"
import IconLock from "@/shared/assets/icons/lock.svg?react"
import IconGlobe from "@/shared/assets/icons/globe.svg?react"

export function DocumentItem({ name, handleClick, handleDelete, handleChangeAccess, docAccess }) {
    return (
        <div className="document-item" onClick={ handleClick }>
            <p className="document-name">{name}</p>
            <div className="document-item-footer">
                {docAccess ? (
                    <IconGlobe
                        className="action-icon"
                        onClick={ (e) => { e.stopPropagation(); handleChangeAccess() } }
                    />
                ) : (
                    <IconLock
                        className="action-icon"
                        onClick={ (e) => { e.stopPropagation(); handleChangeAccess() } }
                    />
                )}
                <IconTrash
                    className="action-icon icon-trash"
                    onClick={ (e) => { e.stopPropagation(); handleDelete() } }
                />
            </div>
        </div>
    )
}
