import { useDispatch, useSelector } from "react-redux"
import "./HistoryPanel.css"
import { DocumentPatchItem, getDocumentPatches } from "@/entities/document"
import { formatDate } from "../lib/date-formater"
import { loadFromServer } from "@/features/load-from-server"

export function HistoryPanel() {
    const dispatch = useDispatch()

    const patches = useSelector(getDocumentPatches)

    const handleLoadPatch = (id) => {
        dispatch(loadFromServer({ docName: "testname.md",  reqPatchId: id}))
    }

    return (
        <div className="history-panel">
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