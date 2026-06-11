import "./MarkdownMenubar.css"
import { useEffect, useRef, useState } from "react"
import { useNavigate, useSearchParams } from "react-router"
import { saveToDevice } from "@/features/save-to-device"
import { loadFromServer } from "@/features/load-from-server"
import { useDispatch, useSelector } from "react-redux"
import { saveToServer } from "@/features/save-to-server"
import { buildDocument, getDocumentState, setDocument } from "@/entities/document"
import { getUserToken } from "@/entities/user"
import IconHistory from "@/shared/assets/icons/history.svg?react"
import { loadFromDevice } from "@/features/load-from-device"
import { getDocExt } from "@/features/get-doc-ext"
import { Button, Popup } from "@/shared/ui"

export function MarkdownMenubar({ editorTextRef, handleHistory }) {
    const menubarRef = useRef("")
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const doc = useSelector(getDocumentState)
    const token = useSelector(getUserToken)
    const [saveToServerPopup, setSaveToServerPopup] = useState(false)
    const [inputPatchName, setInputPatchName] = useState("")
    const [searchParams] = useSearchParams()

    useEffect(() => {
        const docId = searchParams.get("doc")
        if (docId != null) {
            dispatch(loadFromServer({ token, docId: parseInt(docId) }))
        }
    }, [])

    const setDoc = () => {
        const newDoc = buildDocument({
            inpId:   doc.id,
            inpName: doc.name,
            inpType: doc.type,
            inpBody: editorTextRef.current
        })
        dispatch(setDocument(newDoc))
        return newDoc
    }

    const handleSaveToDevice = () => saveToDevice(setDoc())

    const handleSaveToServer = async () => {
        const newDoc = setDoc()
        await saveToServer({ token, doc: newDoc, needCreate: doc.id <= 0, patchName: inputPatchName })
        handleLoadFromServer()
    }

    const handleLoadFromServer = () => {
        dispatch(loadFromServer({ token, docName: doc.name }))
    }

    const handleLoadFromDevice = (file) => {
        dispatch(loadFromDevice({ file }))
    }

    return (
        <div className="markdown-menubar" ref={menubarRef}>
            {saveToServerPopup && (
                <Popup
                    handleClose={ () => setSaveToServerPopup(false) }
                    content={
                        <div className="popup-body">
                            <h3>Save version</h3>
                            <div className="field">
                                <label>Version name (optional)</label>
                                <input
                                    placeholder="e.g. final draft…"
                                    onChange={ (e) => setInputPatchName(e.target.value) }
                                />
                            </div>
                            <div className="popup-buttons">
                                <Button text="Cancel" variant="ghost"   handleClick={ () => setSaveToServerPopup(false) }/>
                                <Button text="Save"   variant="primary" handleClick={ () => { handleSaveToServer(); setSaveToServerPopup(false) } }/>
                            </div>
                        </div>
                    }
                />
            )}

            {/* Brand — links back to account */}
            <button className="menubar-brand" onClick={ () => navigate("/account") }>
                <span>Share</span><span>Text</span>
            </button>

            <div className="menubar-sep"/>

            {/* File menus */}
            <div className="menubar-menus">
                <div className="menu-item">
                    <span>Save</span>
                    <div className="dropdown">
                        <label onClick={ handleSaveToDevice }>To device</label>
                        <label onClick={ () => setSaveToServerPopup(true) }>To server</label>
                    </div>
                </div>
                <div className="menu-item">
                    <span>Load</span>
                    <div className="dropdown">
                        <input
                            id="hidden-file-input"
                            type="file"
                            onChange={ (e) => handleLoadFromDevice(e.target.files[0]) }
                        />
                        <label htmlFor="hidden-file-input">From device</label>
                        <label onClick={ handleLoadFromServer }>From server</label>
                    </div>
                </div>
            </div>

            {/* Document title — centered */}
            <p className="menubar-title">
                {doc.name ? `${doc.name}.${getDocExt(doc.type)}` : "Untitled"}
            </p>

            {/* Right: history toggle */}
            <div className="menubar-right">
                <IconHistory
                    className="action-icon icon-history"
                    onClick={ handleHistory }
                />
            </div>
        </div>
    )
}
