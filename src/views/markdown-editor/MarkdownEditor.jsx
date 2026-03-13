import { EditorView, minimalSetup } from "codemirror"
import "./MarkdownEditor.css"
import { useEffect, useRef } from "react"
import { markdown } from "@codemirror/lang-markdown"
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language"
import { tags } from "@lezer/highlight"
import { drawSelection, highlightActiveLine } from "@codemirror/view"


const editorHighlight = HighlightStyle.define([
  {
    tag: tags.heading1,
    fontSize: "2.2em"
  },
  {
    tag: tags.heading2,
    fontSize: "2em"
  },
  {
    tag: tags.heading3,
    fontSize: "1.8em"
  },
  {
    tag: tags.heading4,
    fontSize: "1.6em"
  },
  {
    tag: tags.heading5,
    fontSize: "1.4em"
  },
  {
    tag: tags.heading6,
    fontSize: "1.2em"
  },
])


export default function MarkdownEditor() {
    const rootMarkdownEditor = useRef(null)

    useEffect(() => {
      if (rootMarkdownEditor.current == null) return

      const view = new EditorView({
        doc:"# Hi",
        parent: document.getElementById("root-markdown-editor"),
        extensions: [
          minimalSetup,
          markdown(),
          syntaxHighlighting(editorHighlight),
          highlightActiveLine(),
          drawSelection(),
          EditorView.lineWrapping,
        ],
      })

      return () => view.destroy()
    })
    
    return (
      <div id="root-markdown-editor" ref={rootMarkdownEditor}>
      </div>
    )
}