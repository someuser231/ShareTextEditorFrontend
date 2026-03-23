import { Input, Button } from "@/shared/ui"
import { useState } from "react"
import { authByCredentials } from "../model/auth-by-credentials"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router"

export function AuthByCredentials() {
    const [login, setLogin] = useState("")
    const [password, setPassword] = useState("")

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogin = async () => {
        try {
            const result = await dispatch(authByCredentials({name: login, password: password})).unwrap()
            return (
                navigate("/account", {replace: true})
            )
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <>
            <Input
                ph={"Login..."}
                value={login}
                handleChange={ (e) => setLogin(e.target.value) }
            />
            <Input
                ph={"Password..."}
                value={password}
                handleChange={ (e) => setPassword(e.target.value) }
            />
            <Button
                text={"Log In"}
                handleClick={ handleLogin }
            />
        </>
    )
}