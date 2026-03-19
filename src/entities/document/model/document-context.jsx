import { createContext, use, useState } from "react";
import { saveToDevice } from "../../../features/save-to-device/model/save-to-device";

export const DocumentContext = createContext(null)

export default function DocumentProvider({ children }) {
    const [docName, setDocName] = useState("")
    const [docBody, setDocBody] = useState("")

    const handleSaveToServer = async () => {
        const response = await saveToServer("testname.md", "text/markdown", editorValueRef.current)
        console.log(await response.text())
    }

    const handleSaveToDevice = () => {
        saveToDevice("testname.md", "text/markdown", editorValueRef.current)
    }

    const handleLoadFromServer = async () => {
        const responseBody = await loadFromServer("testname.md")
        setEditorValue(responseBody)
        editorValueRef.current = responseBody
    }

    return (
        <DocumentContext.Provider value={{docName, docBody, }}>
            {children}
        </DocumentContext.Provider>
    )
}