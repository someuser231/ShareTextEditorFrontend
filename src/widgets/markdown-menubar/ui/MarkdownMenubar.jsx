import "./MarkdownMenubar.css"
import { useRef, useEffect } from "react"
import { Button } from "@/shared/ui"
import { useNavigate } from "react-router"
import { saveToDevice } from "@/features/save-to-device"
import { loadFromServer } from "@/features/load-from-server"
import { useDispatch, useSelector } from "react-redux"
import { saveToServer } from "@/features/save-to-server"
import { buildDocument, DOCUMENT_TYPES, documentType, getDocumentState, setDocument } from "@/entities/document"
import { getUserToken } from "@/entities/user"

export function MarkdownMenubar({ editorTextRef, handleHistory }) {
    const menubarRef = useRef("")
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const doc = useSelector(getDocumentState)
    const token = useSelector(getUserToken)

    const setDoc = () => {
        const newDoc = buildDocument({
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

    const handleSaveToServer = () => {
        const newDoc = setDoc()
        dispatch(saveToServer({ token: token, doc: newDoc }))
    }

    const handleLoadFromServer = () => {
        dispatch(loadFromServer({ token: token, docName: doc.name }))
    }

    return (
        <div className="markdown-menubar" ref={menubarRef}>
            <div className="markdown-menubar-left">
                <Button
                    text={"Save to the device"}
                    handleClick={ handleSaveToDevice }
                />
                <Button
                    text={"Load from the device"}
                    handleClick={ () => alert("Load from the device") }
                />
                <Button
                    text={"Save to the server"}
                    handleClick={ handleSaveToServer }
                />
                <Button
                    text={"Load from the server"}
                    handleClick={ handleLoadFromServer }
                />
            </div>
            <div className="markdown-menubar-right">
                <Button
                    text={"Account"}
                    handleClick={ () => navigate("/account")}
                />
                <Button
                    text={"History"}
                    handleClick={ handleHistory }
                />
            </div>
        </div>
    )
}