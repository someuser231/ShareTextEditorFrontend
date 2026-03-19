import { EditorView, minimalSetup } from "codemirror"
import "./Editor.css"
import { useContext, useEffect, useRef, useState } from "react"
import { markdown } from "@codemirror/lang-markdown"
import { HighlightStyle, language, syntaxHighlighting, syntaxTree } from "@codemirror/language"
import { tags } from "@lezer/highlight"
import { Decoration, drawSelection, highlightActiveLine, ViewPlugin } from "@codemirror/view"
import { Strikethrough, Table } from "@lezer/markdown"
import { RangeSetBuilder } from "@codemirror/state"
import CodeMirror from '@uiw/react-codemirror';
import { saveToDevice } from "@/features/save-to-device"

const editorHighlight = HighlightStyle.define([
    {
        tag: tags.heading1,
        fontSize: "1.6em",
        fontWeight: "bold"
    },
    {
        tag: tags.heading2,
        fontSize: "1.5em",
        fontWeight: "bold"
    },
    {
        tag: tags.heading3,
        fontSize: "1.4em",
        fontWeight: "bold"
    },
    {
        tag: tags.heading4,
        fontSize: "1.3em",
        fontWeight: "bold"
    },
    {
        tag: tags.heading5,
        fontSize: "1.2em",
        fontWeight: "bold"
    },
    {
        tag: tags.heading6,
        fontSize: "1.1em",
        fontWeight: "bold"
    },
    {
        tag: tags.emphasis,
        fontStyle: "italic"
    },
    {
        tag: tags.strong,
        fontWeight: "bold"
    },
    {
        tag: tags.strikethrough,
        textDecoration: "line-through"
    }
])

const hideMarkdownMarkers = ViewPlugin.fromClass(class {
    constructor(view) {
        this.decorations = this.computeDecorations(view)
    }

    update(update) {
        if (update.docChanged || update.selectionSet) {
            this.decorations = this.computeDecorations(update.view)
        }
    }

    computeDecorations(view) {
        const builder = new RangeSetBuilder()

        const cursorLine = view.state.doc.lineAt(view.state.selection.main.head).number

        for (let { from, to } of view.visibleRanges) {
            syntaxTree(view.state).iterate({
                from, to,
                enter: (node) => {
                    const markers = [
                    "HeaderMark",
                    "EmphasisMark",
                    "StrongMark",
                    "StrikethroughMark"
                    ]

                    if (markers.includes(node.name)) {
                    const line = view.state.doc.lineAt(node.from).number
                    
                    if (line !== cursorLine) {
                        builder.add(node.from, node.to, Decoration.replace({}))
                    }
                    }
                }
            })
        }
        return builder.finish()
    }
},
{
    decorations: v => v.decorations 
})

const codeMirrorExtensions = [
  minimalSetup,
  markdown({
    extensions: [Strikethrough, Table]
  }),
  syntaxHighlighting(editorHighlight),
  highlightActiveLine(),
  drawSelection(),
  EditorView.lineWrapping,
  hideMarkdownMarkers
]

export function Editor() {
    const editorValueRef = useRef("")
    const menubarRef = useRef("")

    useEffect(() => {
        const menubarH = menubarRef.current
        if (menubarH == null) return

        const observer = new ResizeObserver((els) => {
            for (let i of els) {
            const height = i.target.offsetHeight

            document.documentElement.style.setProperty('--menubar-height', `${height}px`)
            }
        })

        observer.observe(menubarH)
        return () => observer.disconnect()
    }, [])

    

    return (
        <div id="root-markdown-editor">
            <div id="menubar" ref={menubarRef}>
            <div id="menubar-left">
                <button onClick={ saveToDevice }>Save to the device</button>
                <button onClick={ () => console.log("save to server") }>Save to the server</button>
                <button onClick={ () => console.log("load from server") }>Load from the server</button>
            </div>
            <div id="menubar-right">
                <button>Account</button>
            </div>
            </div>
            <CodeMirror 
                value={""}
                basicSetup={false}
                className="codemirror-wrap"
                extensions={codeMirrorExtensions}
                onChange={(value) => editorValueRef.current = value}
            />
        </div>
    )
}