import { syntaxTree } from "@codemirror/language"
import { RangeSetBuilder } from "@codemirror/state"
import { Decoration, ViewPlugin } from "@codemirror/view"

export const hideMarkdownMarkers = ViewPlugin.fromClass(class {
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