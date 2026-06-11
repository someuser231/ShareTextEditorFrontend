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
import { getFriendsState } from "@/entities/friends"
import { loadAccessesFromServer } from "@/features/load-accesses-from-server"
import { setAccessesInServer } from "@/features/set-accesses-in-server"
import { deleteAccessesInServer } from "@/features/delete-accesses-in-server"

export function AccountDocumentsList() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const token    = useSelector(getUserToken)
    const friends  = useSelector(getFriendsState)

    const [documentPopup, setDocumentPopup] = useState(false)
    const [docs, setDocs]                   = useState([])
    const [inputDocName, setInputDocName]   = useState("")
    const [accessPopup, setAccessPopup]     = useState(false)
    const [accesses, setAccesses]           = useState([])
    const [documentId, setDocumentId]       = useState(0)
    const [copiedId, setCopiedId]           = useState(null)

    const handleLoadDocs = async () => {
        const response = await loadAllDocsFromServer(token)
        setDocs(response != null ? response : [])
    }

    const handleOpenDoc = async (docName) => {
        await dispatch(loadFromServer({ token, docName }))
        navigate("/editor")
    }

    const handleCreateDoc = (docName) => {
        dispatch(createDocument({ docName, docType: DOCUMENT_TYPES.MARKDOWN.TYPE }))
        navigate("/editor")
    }

    const handleDeleteDoc = async (docId) => {
        await deleteFromServer(token, docId)
        handleLoadDocs()
    }

    const handleLoadAccesses = async (docId) => {
        const response = await loadAccessesFromServer(token, docId)
        setAccesses(response != undefined ? response : [])
    }

    const handleSetAccesses = async () => {
        await setAccessesInServer(token, accesses)
    }

    const handleDeleteAccesses = async (docId) => {
        await deleteAccessesInServer(token, docId)
    }

    const handleCopyLink = (docId) => {
        navigator.clipboard.writeText(`${window.location.origin}/editor?doc=${docId}`)
        setCopiedId(docId)
        setTimeout(() => setCopiedId(null), 2000)
    }

    const handleAddAccess = (docId, userId, userName, statusId) => {
        setAccesses(prev => [...prev, { document_id: docId, user_id: userId, user_name: userName, status_id: statusId }])
    }

    useEffect(() => { handleLoadDocs() }, [])

    return (
        <div className="account-documents-list">

            {documentPopup && (
                <Popup
                    handleClose={ () => setDocumentPopup(false) }
                    content={
                        <div className="popup-body">
                            <h3>New document</h3>
                            <div className="field">
                                <label>Document name</label>
                                <input
                                    placeholder="My document…"
                                    onChange={ (e) => setInputDocName(e.target.value) }
                                />
                            </div>
                            <div className="popup-buttons">
                                <Button text="Cancel" variant="ghost"   handleClick={ () => setDocumentPopup(false) }/>
                                <Button text="Create" variant="primary" handleClick={ () => handleCreateDoc(inputDocName) }/>
                            </div>
                        </div>
                    }
                />
            )}

            {accessPopup && (
                <Popup
                    handleClose={ () => setAccessPopup(false) }
                    content={
                        <div className="popup-body popup-access">
                            <h3>Manage access</h3>

                            {accesses.length > 0 && (
                                <div className="access-list">
                                    {accesses.map( (ac) => (
                                        <div className="access-row" key={ac.user_id}>
                                            <p className="access-name">{ac.user_name}</p>
                                            <span
                                                className="access-badge"
                                                onClick={ () => setAccesses(accesses.map(a =>
                                                    a.user_id === ac.user_id
                                                        ? { ...a, status_id: a.status_id === 1 ? 2 : 1 }
                                                        : a
                                                )) }
                                            >
                                                {ac.status_id === 1 ? "Read" : "Write"}
                                            </span>
                                            <Button
                                                text="Remove"
                                                variant="ghost"
                                                handleClick={ () => setAccesses(accesses.filter(a => a.user_id !== ac.user_id)) }
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {friends.some(f => f.friendship_status === 2 && !accesses.some(a => a.user_id === f.id)) && (
                                <>
                                    <label>Add from friends</label>
                                    <div className="friends-for-access">
                                        {friends.map( (friend) =>
                                            friend.friendship_status === 2 && !accesses.some(a => a.user_id === friend.id) ? (
                                                <div key={friend.id} className="friend-access-row">
                                                    <p>{friend.name}</p>
                                                    <Button
                                                        text="Add access"
                                                        variant="secondary"
                                                        handleClick={ () => handleAddAccess(documentId, friend.id, friend.name, 2) }
                                                    />
                                                </div>
                                            ) : null
                                        )}
                                    </div>
                                </>
                            )}

                            <div className="popup-buttons">
                                <Button text="Close" variant="ghost"   handleClick={ () => setAccessPopup(false) }/>
                                <Button text="Save"  variant="primary" handleClick={ async () => {
                                    if (accesses.length > 0) await handleSetAccesses()
                                    else await handleDeleteAccesses(documentId)
                                    await handleLoadDocs()
                                    setAccessPopup(false)
                                }}/>
                            </div>
                        </div>
                    }
                />
            )}

            <div className="docs-header">
                <h2>Documents</h2>
                <Button
                    text="New document"
                    variant="primary"
                    icon={ <IconPlus width="14px" height="14px"/> }
                    handleClick={ () => setDocumentPopup(true) }
                />
            </div>

            <hr/>

            <div className="docs-list">
                {docs.length === 0 ? (
                    <p className="docs-empty">No documents yet. Create your first one!</p>
                ) : (
                    docs.map( (doc) => (
                        <DocumentItem
                            key={doc.id}
                            name={doc.name}
                            handleClick={ () => handleOpenDoc(doc.name) }
                            handleDelete={ () => handleDeleteDoc(doc.id) }
                            handleChangeAccess={ () => { handleLoadAccesses(doc.id); setDocumentId(doc.id); setAccessPopup(true) } }
                            handleCopyLink={ () => handleCopyLink(doc.id) }
                            docAccess={doc.is_public}
                            copied={copiedId === doc.id}
                        />
                    ))
                )}
            </div>
        </div>
    )
}
