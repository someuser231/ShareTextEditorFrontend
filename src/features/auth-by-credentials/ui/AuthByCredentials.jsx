import { Input, Button } from "@/shared/ui"
import { useState } from "react"
import { authByCredentials } from "../model/auth-by-credentials"

export function AuthByCredentials() {
    const [login, setLogin] = useState("")
    const [password, setPassword] = useState("")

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
                handleClick={ () => authByCredentials(login, password) }
            />
        </>
    )
}