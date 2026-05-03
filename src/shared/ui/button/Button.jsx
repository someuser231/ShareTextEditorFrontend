import "./Button.css"

export function Button({ text, icon, handleClick }) {
    return (
        <button className="button"
            onClick={ handleClick }
        >{icon}{text}</button>
    )
}
