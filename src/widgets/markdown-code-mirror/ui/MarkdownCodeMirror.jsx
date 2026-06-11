import "./MarkdownCodeMirror.css"
import { markdown } from "@codemirror/lang-markdown"
import { syntaxHighlighting } from "@codemirror/language"
import { drawSelection, highlightActiveLine } from "@codemirror/view"
import { Strikethrough, Table } from "@lezer/markdown"
import { EditorView, minimalSetup } from "codemirror"
import ReactCodeMirror from "@uiw/react-codemirror"
import { editorHighlight } from "../config/editor-highlight"
import { hideMarkdownMarkers } from "../lib/hide-markdown-markers"
import { useRef } from "react"
import { useSelector } from "react-redux"
import { getDocumentAccessDate, getDocumentBody } from "@/entities/document"

export function MarkdownCodeMirror({ editorTextRef, onTextChange }) {
    const body       = useSelector(getDocumentBody)
    const accessDate = useSelector(getDocumentAccessDate)

    const syncedAt = useRef(null)
    if (syncedAt.current !== accessDate) {
        syncedAt.current      = accessDate
        editorTextRef.current = body
    }

    return (
        <ReactCodeMirror
            key={accessDate}
            value={body}
            basicSetup={false}
            className="codemirror-wrap"
            extensions={[
                minimalSetup,
                markdown({
                    extensions: [Strikethrough, Table]
                }),
                syntaxHighlighting(editorHighlight),
                highlightActiveLine(),
                drawSelection(),
                EditorView.lineWrapping,
                hideMarkdownMarkers
            ]}
            onChange={(value) => {
                editorTextRef.current = value
                onTextChange?.(value)
            }}
        />
    )
}