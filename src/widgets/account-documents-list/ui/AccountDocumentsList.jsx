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

export function AccountDocumentsList() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const token = useSelector(getUserToken)

    const [docs, setDocs] = useState([])

    const handleLoadDocs = async () => {
        setDocs(await loadAllDocsFromServer(token))
    }

    const handleOpenDoc = (docName) => {
        dispatch(loadFromServer({ docName: docName }))
        navigate("/editor")
    }

    const handleCreateDoc = () => {
        const docName = prompt("Input a name for the new document:")
        dispatch(createDocument({ docName: docName, docType: DOCUMENT_TYPES.MARKDOWN.TYPE }))
        navigate("/editor")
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
                            handleDelete={ () => alert("delete") }
                        />
                    ))
                }
            </div>
        </div>
    )
}