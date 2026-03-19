import { validatePassword, checkPasswordsMatch } from "@/features/validate-password";
import { Input, Button } from "@/shared/ui";
import { useState } from "react";
import { registerByEmail } from "../model/register-by-email";

export function RegisterByEmail() {
    const [email, setEmail] = useState("")
    const [login, setLogin] = useState("")
    const [password, setPassword] = useState("")
    const [passwordRepeating, setPasswordRepeating] = useState("")

    const handleClick = async () => {
        try {
            if (!validatePassword(password)) throw new Error("The password should be 8 character at least")
            if (!checkPasswordsMatch(password, passwordRepeating)) throw new Error("Passwords don't match")
            await registerByEmail(email, login, password)
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <>
            <Input
                ph={"E-mail..."}
                value={email}
                handleChange={ (e) => setEmail(e.target.value) }
            />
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
            <Input
                ph={"Repeat the password..."}
                value={passwordRepeating}
                handleChange={ (e) => setPasswordRepeating(e.target.value) }
            />
            <Button
                text={"Register"}
                handleClick={ handleClick }
            />
        </>
    )
}