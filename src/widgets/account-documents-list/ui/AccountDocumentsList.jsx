import "./AccountDocumentsList.css"
import { Button, Popup } from "@/shared/ui"
import { DOCUMENT_TYPES, DocumentItem } from "@/entities/document"
import { useDispatch, useSelector } from "react-redux"
import { loadAllDocsFromServer } from "@/features/load-all-docs-from-server"
import { getUserToken } from "@/entities/user"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { loadFromServer } from "@/features/load-from-server"
import { createDocument } from "@/features/create-document"
import { deleteFromServer } from "@/features/delete-doc-from-server"
import IconPlus from "@/shared/assets/icons/plus.svg?react"

export function AccountDocumentsList() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const token = useSelector(getUserToken)
    const [documentPopup, setDocumentPopup] = useState(false)
    const [docs, setDocs] = useState([])
    const [inputDocName, setInputDocName] = useState("")

    const handleLoadDocs = async () => {
        const response = await loadAllDocsFromServer(token)
        setDocs(response != null ? response : [])
    }

    const handleOpenDoc = (docName) => {
        dispatch(loadFromServer({ token: token, docName: docName }))
        navigate("/editor")
    }

    const handleCreateDoc = (docName) => {
        dispatch(createDocument({ docName: docName, docType: DOCUMENT_TYPES.MARKDOWN.TYPE }))
        navigate("/editor")
    }

    const handleDeleteDoc = async (docId) => {
        await deleteFromServer(token, docId)
        handleLoadDocs()
    }

    useEffect(()=>{
        handleLoadDocs()
    }, [])

    return (
        <div className="account-documents-list">
            {
                documentPopup && (
                    <Popup
                        handleClose={ () => setDocumentPopup(false) }
                        content={
                            <div className="popup-document">
                                <input onChange={ (e) => setInputDocName(e.target.value) }/>
                                <div className="popup-buttons">
                                    <Button
                                        text="Cancel"
                                        handleClick={ () => setDocumentPopup(false) }
                                    />
                                    <Button
                                        text="Create"
                                        handleClick={ () => handleCreateDoc(inputDocName) }
                                    />
                                </div>
                            </div>
                        }
                    />
                )
            }
            <div className="documents-add-button-container">
                <div className="button-padding"/>
                <Button
                    text={"Create new document"}
                    icon={<IconPlus
                        width="32px"
                        height="32px"
                        style={{marginRight:"10px"}}
                    />}
                    handleClick={ () => setDocumentPopup(true) }
                />
            </div>
            <hr/>
            <div className="docs-list">
                {
                    docs.map( (doc) => (
                        <DocumentItem
                            key={doc.name}
                            name={doc.name}
                            handleClick={ () => handleOpenDoc(doc.name) }
                            handleDelete={ () => handleDeleteDoc(doc.id) }
                        />
                    ))
                }
            </div>
        </div>
    )
}
