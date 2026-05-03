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
import IconAccount from "@/shared/assets/icons/account.svg?react"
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
    const [searchParams] = useSearchParams();
 
    useEffect(()=>{
        const docId = searchParams.get("doc")
        if (docId != null) {
            dispatch(loadFromServer({ token: token, docId: parseInt(docId) }))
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

    const handleSaveToDevice = () =>{
        const newDoc = setDoc()
        saveToDevice(newDoc)
    }

    const handleSaveToServer = async () => {
        const newDoc = setDoc()
        await saveToServer({ token: token, doc: newDoc, needCreate: doc.id <= 0, patchName: inputPatchName})
        handleLoadFromServer()
    }

    const handleLoadFromServer = () => {
        dispatch(loadFromServer({ token: token, docName: doc.name }))
    }

    const handleLoadFromDevice = (file) => {
        dispatch(loadFromDevice({ file }))
    }

    const handleBackToAccount = () => {
        navigate("/account")
    }

    return (
        <div className="markdown-menubar" ref={menubarRef}>
            {
                saveToServerPopup && (
                    <Popup
                        handleClose={ () => setSaveToServerPopup(false) }
                        content={
                            <div className="popup-save-to-server">
                                <p>Save?</p>
                                <input onChange={(e) => setInputPatchName(e.target.value)}/>
                                <div className="popup-buttons">
                                    <Button
                                        text="No"
                                        handleClick={ () => setSaveToServerPopup(false) }
                                    />
                                    <Button
                                        text="Yes"
                                        handleClick={ () => {handleSaveToServer(); setSaveToServerPopup(false)} }
                                    />
                                </div>
                            </div>
                        }
                    />
                )
            }
            <div className="markdown-menubar-left">
                <div className="menubar-icons">
                    <IconHistory
                        className="action-icon icon-history"
                        onClick={ handleHistory }
                    />
                    <IconAccount
                        className="action-icon"
                        onClick={ handleBackToAccount }
                    />
                </div>
                <div className="menubar-sl">
                    <div className="save-block">
                        <p>Save...</p>
                        <div className="dropdown save-panel">
                            <label onClick={ handleSaveToDevice }>
                                to device
                            </label>
                            <label onClick={ () => setSaveToServerPopup(true) }>
                                to server
                            </label>
                        </div>
                    </div>
                    <div className="load-block">
                        <p>Load...</p>
                        <div className="dropdown load-panel">
                            <input
                                id="hidden-file-input"
                                type="file"
                                onChange={ (e) => handleLoadFromDevice(e.target.files[0]) }
                            />
                            <label 
                                htmlFor="hidden-file-input"
                            >
                                from device
                            </label>
                            <label onClick={ handleLoadFromServer }>
                                from server
                            </label>
                    </div>
                    </div>
                </div>
            </div>
            <p>{doc.name}.{getDocExt(doc.type)}</p>
            <div className="markdown-menubar-right"/>
        </div>
    )
}
