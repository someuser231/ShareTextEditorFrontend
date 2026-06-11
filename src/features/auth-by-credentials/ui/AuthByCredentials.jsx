import { Input, Button } from "@/shared/ui"
import { useState } from "react"
import { authByCredentials } from "../model/auth-by-credentials"
import { useDispatch } from "react-redux"
import { useNavigate, Link } from "react-router"

export function AuthByCredentials() {
    const [login, setLogin] = useState("")
    const [password, setPassword] = useState("")

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogin = async () => {
        try {
            await dispatch(authByCredentials({ name: login, password: password })).unwrap()
            navigate("/account", { replace: true })
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <>
            <div className="field">
                <label>Username</label>
                <Input
                    ph={"Enter your username"}
                    value={login}
                    handleChange={ (e) => setLogin(e.target.value) }
                />
            </div>
            <div className="field">
                <label>Password</label>
                <Input
                    ph={"Enter your password"}
                    value={password}
                    handleChange={ (e) => setPassword(e.target.value) }
                    type="password"
                />
            </div>
            <Button
                text={"Log In"}
                variant="primary"
                handleClick={ handleLogin }
            />
            <p>No account? <Link to="/register">Register</Link></p>
        </>
    )
}
