import { useDispatch, useSelector } from "react-redux"
import "./HistoryPanel.css"
import { DocumentPatchItem, getDocumentPatches, getDocumentState } from "@/entities/document"
import { formatDate } from "../lib/date-formater"
import { loadFromServer } from "@/features/load-from-server"
import { getUserToken } from "@/entities/user"

export function HistoryPanel() {
    const dispatch = useDispatch()
    const token    = useSelector(getUserToken)
    const doc      = useSelector(getDocumentState)
    const patches  = useSelector(getDocumentPatches)

    const handleLoadPatch = (id) => {
        dispatch(loadFromServer({ token, docId: doc.id, docName: doc.name, reqPatchId: id }))
    }

    return (
        <div className="history-panel">
            <div className="history-panel-header">
                <span>History</span>
            </div>
            <div className="history-panel-scroll">
                {patches.length === 0 ? (
                    <p className="history-panel-empty">No versions saved yet</p>
                ) : (
                    patches.map( (patch) => (
                        <DocumentPatchItem
                            key={patch.id}
                            name={patch.name}
                            author={patch.creatorName}
                            date={formatDate(patch.creationTime)}
                            handleClick={ () => handleLoadPatch(patch.id) }
                        />
                    ))
                )}
            </div>
        </div>
    )
}
