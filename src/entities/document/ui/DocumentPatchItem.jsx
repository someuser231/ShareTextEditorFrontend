import "./DocumentPatchItem.css"

export function DocumentPatchItem({ name, author, date, handleClick }) {
    return (
        <div
            className="document-patch-item"
            onClick={ handleClick }
        >
            <p>{name}</p>
            <p>{author}</p>
            <p>{date}</p>
        </div>
    )
}