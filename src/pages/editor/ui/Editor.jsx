import { BottomStatusBar } from "@/widgets/bottom-status-bar"
import "./Editor.css"
import { HistoryPanel } from "@/widgets/history-panel"
import { MarkdownCodeMirror } from "@/widgets/markdown-code-mirror"
import { MarkdownMenubar } from "@/widgets/markdown-menubar"
import { useRef, useState } from "react"


export function Editor() {
    const editorTextRef = useRef("")
    const [openHistory, setOpenHistory] = useState(false)
    const [openAdv, setOpenAdv] = useState(true)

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
                {openHistory && (
                    <div className="side-menu history">
                        <HistoryPanel/>
                    </div>
                )}
                <div className="codemirror-editor">
                    <MarkdownCodeMirror editorTextRef={editorTextRef}/>
                </div>
                {
                    openAdv && (
                        <div className="side-menu advertisement">
                            <p>Your advertisement could be placed here!</p>
                        </div>
                    )
                }
            </div>
            <BottomStatusBar />
        </div>
    )
}
