import { useDispatch, useSelector } from "react-redux"
import "./HistoryPanel.css"
import { DocumentPatchItem, getDocumentPatches, getDocumentState } from "@/entities/document"
import { formatDate } from "../lib/date-formater"
import { loadFromServer } from "@/features/load-from-server"
import { getUserToken } from "@/entities/user"

export function HistoryPanel() {
    const dispatch = useDispatch()
    const token = useSelector(getUserToken)
    const doc = useSelector(getDocumentState)
    const patches = useSelector(getDocumentPatches)

    const handleLoadPatch = (id) => {
        dispatch(loadFromServer({ token: token, docId: doc.id, docName: doc.name,  reqPatchId: id}))
    }

    return (
        <div className="history-panel">
            {
                patches.length > 0 && (
                    <hr/>
                )
            }
            {
                patches.map( (patch, key) =>(
                    <DocumentPatchItem
                        key={key}
                        name={patch.name}
                        author={patch.creatorName}
                        date={formatDate(patch.creationTime)}
                        handleClick={ () => handleLoadPatch(patch.id) }
                    />
                ))
            }
        </div>
    )
}
