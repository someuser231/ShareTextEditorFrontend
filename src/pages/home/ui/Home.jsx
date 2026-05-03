import { Popup } from "@/shared/ui";
import { useState } from "react";

export function Home() {
    
    const [popup, setPopup] = useState(true)

    return (
        <>
            {
                popup && (<Popup handleClose={ () => setPopup(false) }/>)
            }
        </>
    )
}
