export function Button({ text, handleClick }) {
    return (
        <button
            onClick={ handleClick }
        >{text}</button>
    )
}