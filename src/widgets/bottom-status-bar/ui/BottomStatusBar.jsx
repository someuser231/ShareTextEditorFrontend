import "./BottomStatusBar.css"

export function BottomStatusBar({ words = 0, chars = 0 }) {
    return (
        <div className="bottom-status-bar">
            <span className="status-item">{words} {words === 1 ? "word" : "words"}</span>
            <span className="status-sep">·</span>
            <span className="status-item">{chars} {chars === 1 ? "char" : "chars"}</span>
        </div>
    )
}
