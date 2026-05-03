import "./DocumentPatchItem.css"

export function DocumentPatchItem({ name, author, date, handleClick }) {
    return (
        <div
            className="document-patch-item"
            onClick={ handleClick }
        >
            <div className="author-and-date-block">
                <p className="author">{author}</p>
                <p className="date">{date}</p>
            </div>
            <div className="name-block">
                <p className="name">{name}</p>
            </div>
        </div>
    )
}
