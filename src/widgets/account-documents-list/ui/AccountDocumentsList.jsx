import "./AccountDocumentsList.css"
import { Button } from "@/shared/ui"
import { DOCUMENT_TYPES, DocumentItem } from "@/entities/document"
import { useDispatch, useSelector } from "react-redux"
import { loadAllDocsFromServer } from "@/features/load-all-docs-from-server"
import { getUserToken } from "@/entities/user"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { loadFromServer } from "@/features/load-from-server"
import { createDocument } from "@/features/create-document"
import { deleteFromServer } from "@/features/delete-from-server"

export function AccountDocumentsList() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const token = useSelector(getUserToken)

    const [docs, setDocs] = useState([])

    const handleLoadDocs = async () => {
        const response = await loadAllDocsFromServer(token)
        setDocs(response != null ? response : [])
    }

    const handleOpenDoc = (docName) => {
        dispatch(loadFromServer({ token: token, docName: docName }))
        navigate("/editor")
    }

    const handleCreateDoc = () => {
        const docName = prompt("Input a name for the new document:")
        dispatch(createDocument({ docName: docName, docType: DOCUMENT_TYPES.MARKDOWN.TYPE }))
        navigate("/editor")
    }

    const handleDeleteDoc = (docId) => {
        deleteFromServer(token, docId)
    }

    useEffect(()=>{
        handleLoadDocs()
    }, [])

    return (
        <div className="account-documents-list">
            <Button
                text={"Create new document"}
                handleClick={ handleCreateDoc }
            />
            <hr/>
            <div className="docs-list">
                {
                    docs.map( (doc) => (
                        <DocumentItem
                            key={doc.document_name}
                            name={doc.document_name}
                            handleClick={ () => handleOpenDoc(doc.document_name) }
                            handleDelete={ () => handleDeleteDoc(doc.document_id) }
                        />
                    ))
                }
            </div>
        </div>
    )
}