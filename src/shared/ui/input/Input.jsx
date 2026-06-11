export function Input({ ph, value, handleChange, type = "text" }) {
    return (
        <input
            type={type}
            placeholder={ph}
            value={value}
            onChange={handleChange}
        />
    )
}
