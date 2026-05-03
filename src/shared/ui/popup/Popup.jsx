import "./Popup.css"

export function Popup({ handleClose, content }) {
    return (
        <div
            className="popup"
            onClick={ handleClose }
        >
            <div
                className="popup-content"
                onClick={ (e) => e.stopPropagation() }
            >
                {content}
            </div>
        </div>
    )
}
