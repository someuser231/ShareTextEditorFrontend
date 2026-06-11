import "./Button.css"

export function Button({ text, icon, handleClick, variant = "secondary" }) {
    return (
        <button
            className={`button button--${variant}`}
            onClick={handleClick}
        >
            {icon}{text}
        </button>
    )
}
