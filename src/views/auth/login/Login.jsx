import { useState } from "react"
import "./Login.css"

export default function Login() {

    const [login, setLogin] = useState("")
    const [password, setPassword] = useState("")
    const [token, setToken] = useState(null)

    const handleLogin = (event) => setLogin(event.target.value)
    const handlePassword = (event) => setPassword(event.target.value)

    const sendData = async () => {
        const response = await fetch("http://localhost:8080/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({name: login, password: password})
        })

        return response.text()
    }
    const handleSubmit = async (event) => {
        if (event) event.preventDefault()

        try {
            const data = await sendData()
            if (data) {
                setToken(data)
                localStorage.setItem("token", data)
                console.log(data)
            }
        } catch (err) {
            console.error("In handle: ", err)
        }
    }
    
    return (
        <div id="root-login">
            <div>
                <h1>Welcome! <br/> Who are you?</h1>
                <hr/>
            </div>
            <input placeholder="Login..." value={login} onChange={handleLogin}/>
            <input placeholder="Password..." value={password} onChange={handlePassword}/>
            <button onClick={handleSubmit}>Log In</button>
            <div id="or-block">
                <hr/>
                <p>or</p>
                <hr/>
            </div>
            <button>Continue with Google</button>
        </div>
    )
}