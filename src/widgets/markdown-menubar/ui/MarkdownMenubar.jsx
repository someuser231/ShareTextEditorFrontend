import "./MarkdownMenubar.css"
import { useRef, useEffect } from "react"
import { Button } from "@/shared/ui"
import { useNavigate } from "react-router"
import { saveToDevice } from "@/features/save-to-device"
import { loadFromServer } from "@/features/load-from-server"
import { useDispatch } from "react-redux"
import { saveToServer } from "@/features/save-to-server"
import { documentType, setDocument } from "@/entities/document"

export function MarkdownMenubar({ editorTextRef }) {
    const menubarRef = useRef("")
    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {
        const menubarH = menubarRef.current
        if (menubarH == null) return

        const observer = new ResizeObserver((els) => {
            for (let i of els) {
            const height = i.target.offsetHeight

            document.documentElement.style.setProperty('--menubar-height', `${height}px`)
            }
        })

        observer.observe(menubarH)
        return () => observer.disconnect()
    }, [])

    const setDoc = () => {
        const document = documentType({
            name: "testname.md",
            type: "text/markdown",
            body: editorTextRef.current
        })
        dispatch(setDocument(document))
        return document
    }

    const handleSaveToDevice = () =>{
        saveToDevice(setDoc())
    }

    const handleSaveToServer = () => {
        setDoc()
        dispatch(saveToServer())
    }

    const handleLoadFromServer = () => {
        dispatch(loadFromServer({docName: "testname.md"}))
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
            </div>
        </div>
    )
}