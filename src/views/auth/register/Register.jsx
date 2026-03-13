import { useState } from "react"
import "./Register.css"

export default function Register() {
    const [email, setEmail] = useState("")
    const [login, setLogin] = useState("")
    const [password1, setPassword1] = useState("")
    const [password2, setPassword2] = useState("")
    
    const handleEmail = (event) => setEmail(event.target.value)
    const handleLogin = (event) => setLogin(event.target.value)
    const handlePassword1 = (event) => setPassword1(event.target.value)
    const handlePassword2 = (event) => setPassword2(event.target.value)

    const sendData = async () => {
        try {
            const response = await fetch("http://localhost:8080/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({name: login, email: email, password: password2})
            })
            return response
        }
        catch (err) {
            throw new Error(err)
        }
    }
    const handleSubmit = async () => {
        try {
            if (email.length <= 0 || login.length <= 0 || password1.length <= 0 || password1 != password2) {
                throw new Error("Incorrect data filling")
            }
            const response = await sendData()
            if (response.status == 200) {
                console.log("Success: ", response.status)
            }
        }
        catch (err) {
            console.log("In handle: ", err)
        }
    }

    return(
        <div id="root-register">
            <div>
                <h1>Join Us!</h1>
                <hr/>
            </div>
            <input placeholder="E-mail..." value={email} onChange={handleEmail}/>
            <input placeholder="Login..." value={login} onChange={handleLogin}/>
            <input placeholder="Password..." value={password1} onChange={handlePassword1}/>
            <input placeholder="Repeat the password..." value={password2} onChange={handlePassword2}/>
            <button onClick={handleSubmit}>Register</button>
            <div id="or-block">
                <hr/>
                <p>or</p>
                <hr/>
            </div>
            <button>Continue with Google</button>
        </div>
    )
}