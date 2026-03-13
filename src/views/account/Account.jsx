import "./Account.css"
import { Navigate } from "react-router"

export default function Account() {
    if (localStorage.getItem("token") == null) {
        return(
            <Navigate to={"/login"} replace />
        )
    }

    const sendToken = async (token) => {
        if (token == null) {
            throw new Error("Local token is null")
        }

        const response = await fetch("http://localhost:8080/authtest", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            }
        })

        return response
    }
    const handleCheck = async () => {
        try {
            const response = await sendToken(localStorage.getItem("token"))
            if (response.status == 200) {
                const data = await response.text()
                console.log(data)
            }
        }
        catch (err) {
            console.error("In handle: ", err)
        }
    }


    return (
        <div id="root-account">
            <div id="account-data">
                <h1>UserName</h1>
                <p>Email</p>
            </div>
            <div id="files">

            </div>
        </div>
    )
}