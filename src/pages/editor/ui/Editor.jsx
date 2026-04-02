import "./Editor.css"
import { HistoryPanel } from "@/widgets/history-panel"
import { MarkdownCodeMirror } from "@/widgets/markdown-code-mirror"
import { MarkdownMenubar } from "@/widgets/markdown-menubar"
import { useRef, useState } from "react"


export function Editor() {
    const editorTextRef = useRef("")

    const [openHistory, setOpenHistory] = useState(false)

    const handleHistory = () => {
        setOpenHistory(!openHistory)
    }

    return (
        <div className="root-markdown-editor">
            <MarkdownMenubar
                editorTextRef={editorTextRef}
                handleHistory={ handleHistory }
            />
            <div className="editor-place">
                <div className="codemirror-editor">
                    <MarkdownCodeMirror editorTextRef={editorTextRef}/>
                </div>
                {openHistory && (
                    <div className="editor-history">
                        <HistoryPanel/>
                    </div>
                )}
            </div>
        </div>
    )
}