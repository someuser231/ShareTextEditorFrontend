import "./Editor.css"
import { useEffect, useRef, useState } from "react"
import { useNavigate, useSearchParams } from "react-router"
import { useDispatch, useSelector } from "react-redux"
import { buildDocument, getDocumentBody, getDocumentState, setDocument } from "@/entities/document"
import { getUserToken } from "@/entities/user"
import { saveToDevice } from "@/features/save-to-device"
import { saveToServer } from "@/features/save-to-server"
import { loadFromServer } from "@/features/load-from-server"
import { loadFromDevice } from "@/features/load-from-device"
import { getDocExt } from "@/features/get-doc-ext"
import { Button, Popup } from "@/shared/ui"
import IconCross from "@/shared/assets/icons/cross.svg?react"
import { HistoryPanel } from "@/widgets/history-panel"
import { MarkdownCodeMirror } from "@/widgets/markdown-code-mirror"
import { BottomStatusBar } from "@/widgets/bottom-status-bar"

export function Editor() {
    const editorTextRef = useRef("")
    const navigate      = useNavigate()
    const dispatch      = useDispatch()
    const doc           = useSelector(getDocumentState)
    const token         = useSelector(getUserToken)
    const [searchParams] = useSearchParams()

    const body = useSelector(getDocumentBody)

    const calcStats = (text) => ({
        words: text ? text.trim().split(/\s+/).filter(w => w.length > 0).length : 0,
        chars: text ? text.length : 0,
    })

    const [stats,       setStats]       = useState(() => calcStats(body))
    const [savePopup,   setSavePopup]   = useState(false)
    const [patchName,   setPatchName]   = useState("")
    const [sidebarOpen, setSidebarOpen] = useState(false)

    useEffect(() => { setStats(calcStats(body)) }, [body])

    useEffect(() => {
        const docId = searchParams.get("doc")
        if (docId != null) dispatch(loadFromServer({ token, docId: parseInt(docId) }))
    }, [])

    const buildDoc = () => {
        const newDoc = buildDocument({
            inpId:   doc.id,
            inpName: doc.name,
            inpType: doc.type,
            inpBody: editorTextRef.current,
        })
        dispatch(setDocument(newDoc))
        return newDoc
    }

    const handleSaveDevice = () => saveToDevice(buildDoc())

    const handleSaveServer = async () => {
        const d = buildDoc()
        await saveToServer({ token, doc: d, needCreate: d.id <= 0, patchName })
        dispatch(loadFromServer({ token, docName: doc.name }))
    }

    const handleLoadServer = () => dispatch(loadFromServer({ token, docName: doc.name }))
    const handleLoadDevice = (file) => dispatch(loadFromDevice({ file }))

    const docTitle = doc.name ? `${doc.name}.${getDocExt(doc.type)}` : "Untitled"

    return (
        <div className="root-markdown-editor">
            {savePopup && (
                <Popup
                    handleClose={ () => setSavePopup(false) }
                    content={
                        <div className="popup-body">
                            <h3>Save version</h3>
                            <div className="field">
                                <label>Version name (optional)</label>
                                <input
                                    placeholder="e.g. final draft…"
                                    onChange={ (e) => setPatchName(e.target.value) }
                                />
                            </div>
                            <div className="popup-buttons">
                                <Button text="Cancel" variant="ghost"   handleClick={ () => setSavePopup(false) }/>
                                <Button text="Save"   variant="primary" handleClick={ () => { handleSaveServer(); setSavePopup(false) } }/>
                            </div>
                        </div>
                    }
                />
            )}

            {sidebarOpen && <div className="editor-backdrop" onClick={ () => setSidebarOpen(false) }/>}

            <div className={`editor-sidebar${sidebarOpen ? " editor-sidebar--open" : ""}`}>
                <div className="editor-sidebar-header">
                    <button className="editor-sidebar-brand" onClick={ () => navigate("/account") }>
                        <span>Share</span><span>Text</span>
                    </button>
                    <div className="editor-sidebar-docname" title={docTitle}>
                        {docTitle}
                    </div>
                    <button className="editor-sidebar-toggle" onClick={ () => setSidebarOpen(o => !o) }>
                        {sidebarOpen
                            ? <IconCross/>
                            : <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                                <line x1="2" y1="5"  x2="16" y2="5"/>
                                <line x1="2" y1="9"  x2="16" y2="9"/>
                                <line x1="2" y1="13" x2="16" y2="13"/>
                              </svg>
                        }
                    </button>
                </div>

                <div className="editor-sidebar-body">
                    <div className="editor-sidebar-section">
                        <span className="editor-sidebar-label">Save</span>
                        <button className="editor-sidebar-btn" onClick={ handleSaveDevice }>
                            To device
                        </button>
                        <button className="editor-sidebar-btn" onClick={ () => setSavePopup(true) }>
                            To server
                        </button>
                    </div>

                    <div className="editor-sidebar-section">
                        <span className="editor-sidebar-label">Load</span>
                        <label className="editor-sidebar-btn">
                            <input
                                type="file"
                                style={{ display: "none" }}
                                onChange={ (e) => handleLoadDevice(e.target.files[0]) }
                            />
                            From device
                        </label>
                        <button className="editor-sidebar-btn" onClick={ handleLoadServer }>
                            From server
                        </button>
                    </div>

                    <div className="editor-sidebar-history">
                        <HistoryPanel/>
                    </div>
                </div>
            </div>

            <div className="editor-main">
                <div className="editor-writing-area">
                    <MarkdownCodeMirror editorTextRef={editorTextRef} onTextChange={(v) => setStats(calcStats(v))}/>
                </div>
                <BottomStatusBar words={stats.words} chars={stats.chars}/>
            </div>
        </div>
    )
}
