import "./DocumentItem.css"
import IconTrash from "@/shared/assets/icons/trash.svg?react"
import IconLock  from "@/shared/assets/icons/lock.svg?react"
import IconGlobe from "@/shared/assets/icons/globe.svg?react"
import IconLink  from "@/shared/assets/icons/link.svg?react"
import IconOk    from "@/shared/assets/icons/ok.svg?react"

export function DocumentItem({ name, handleClick, handleDelete, handleChangeAccess, handleCopyLink, docAccess, copied }) {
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
                <div className="document-item-actions">
                    {copied ? (
                        <IconOk className="action-icon icon-ok icon-ok--copied"/>
                    ) : (
                        <IconLink
                            className="action-icon icon-link"
                            onClick={ (e) => { e.stopPropagation(); handleCopyLink() } }
                        />
                    )}
                    <IconTrash
                        className="action-icon icon-trash"
                        onClick={ (e) => { e.stopPropagation(); handleDelete() } }
                    />
                </div>
            </div>
        </div>
    )
}
