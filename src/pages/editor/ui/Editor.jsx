import "./Editor.css"
import { MarkdownCodeMirror } from "@/widgets/markdown-code-mirror"
import { MarkdownMenubar } from "@/widgets/markdown-menubar"
import { useRef } from "react"


export function Editor() {
    const editorTextRef = useRef("")
    return (
        <div id="root-markdown-editor">
            <MarkdownMenubar editorTextRef={editorTextRef}/>
            <MarkdownCodeMirror editorTextRef={editorTextRef}/>
        </div>
    )
}