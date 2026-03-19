export function Input({ ph, value, handleChange }) {
    return (
        <input
            placeholder={ph}
            value={value}
            onChange={ handleChange }
        />
    )
}