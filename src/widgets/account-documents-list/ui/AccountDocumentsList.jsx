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
    const token = useSelector(getUserToken)
    const [documentPopup, setDocumentPopup] = useState(false)
    const [docs, setDocs] = useState([])
    const [inputDocName, setInputDocName] = useState("")
    const [accessPopup, setAccessPopup] = useState(false)
    const friends = useSelector(getFriendsState)
    const [accesses, setAccesses] = useState([])
    const [documentId, setDocumentId] = useState(0)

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

    const handleAddAccess = (docId, userId, userName, statusId) => {
        setAccesses(prev => [...prev, {document_id: docId, user_id: userId, user_name: userName, status_id: statusId}])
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
            {
                accessPopup && (
                    <Popup
                        handleClose={ () => setAccessPopup(false) }
                        content={
                            <div className="popup-access">
                                <div className="accesses">
                                    {
                                        accesses.map( (ac) => (
                                            <div
                                                className="access-item"
                                                key={ac.user_id}
                                            >
                                                <p>{ac.user_name}</p>
                                                <p
                                                    onClick={
                                                        () => setAccesses(accesses.map(newAc => {
                                                            if (newAc.user_id == ac.user_id) {
                                                                return {...newAc, status_id: newAc.status_id === 1 ? 2 : 1}
                                                            }
                                                            return newAc
                                                        }))
                                                    }
                                                    style={{marginLeft:"10px", marginRight:"20px"}}>{ac.status_id}</p>
                                                <Button
                                                    text="Delete"
                                                    handleClick={ () => setAccesses(accesses.filter( access => access.user_id !== ac.user_id)) }
                                                />
                                            </div>
                                        ) )
                                    }
                                </div>
                                <div className="friends-for-access">
                                    {
                                        friends.map( (friend) => (
                                            friend.friendship_status == 2 && !accesses.some( ac => ac.user_id === friend.id ) ?
                                                <div
                                                    key={friend.id}
                                                    className="friend-for-access-item"
                                                >
                                                    <p>{friend.name}</p>
                                                    <Button
                                                        text="Add a permition"
                                                        handleClick={ () => handleAddAccess(documentId, friend.id, friend.name, 2) }
                                                    />
                                                </div> : null
                                        ))
                                    }
                                </div>
                                <div className="popup-buttons">
                                    <Button
                                        text="Close"
                                        handleClick={ () => setAccessPopup(false)}
                                    />
                                    <Button
                                        text="Save"
                                        handleClick={ async () => {
                                            if (accesses.length > 0) {
                                                await handleSetAccesses()
                                            } else {
                                                await handleDeleteAccesses(documentId)
                                            }
                                            await handleLoadDocs()
                                            setAccessPopup(false)
                                        }}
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
                            key={doc.id}
                            name={doc.name}
                            handleClick={ () => handleOpenDoc(doc.name) }
                            handleDelete={ () => handleDeleteDoc(doc.id) }
                            handleChangeAccess={ () => {handleLoadAccesses(doc.id); setDocumentId(doc.id); setAccessPopup(true)} }
                            docAccess={doc.is_public}
                        />
                    ))
                }
            </div>
        </div>
    )
}
