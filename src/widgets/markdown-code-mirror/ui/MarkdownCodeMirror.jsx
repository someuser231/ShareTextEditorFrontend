import "./MarkdownCodeMirror.css"
import { markdown } from "@codemirror/lang-markdown"
import { syntaxHighlighting } from "@codemirror/language"
import { drawSelection, highlightActiveLine } from "@codemirror/view"
import { Strikethrough, Table } from "@lezer/markdown"
import { EditorView, minimalSetup } from "codemirror"
import ReactCodeMirror from "@uiw/react-codemirror"
import { editorHighlight } from "../config/editor-highlight"
import { hideMarkdownMarkers } from "../lib/hide-markdown-markers"
import { useSelector } from "react-redux"
import { getDocumentAccessDate, getDocumentBody } from "@/entities/document"

export function MarkdownCodeMirror({ editorTextRef }) {
    editorTextRef.current = useSelector(getDocumentBody)
    
    return (
        <ReactCodeMirror
            key={useSelector(getDocumentAccessDate)}
            value={editorTextRef.current}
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
            onChange={(value) => editorTextRef.current = value}
        />
    )
}