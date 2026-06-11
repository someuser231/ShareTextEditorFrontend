import { validatePassword, checkPasswordsMatch } from "@/features/validate-password"
import { Input, Button } from "@/shared/ui"
import { useState } from "react"
import { registerByEmail } from "../model/register-by-email"
import { useDispatch } from "react-redux"
import { useNavigate, Link } from "react-router"

export function RegisterByEmail() {
    const [email, setEmail] = useState("")
    const [login, setLogin] = useState("")
    const [password, setPassword] = useState("")
    const [passwordRepeating, setPasswordRepeating] = useState("")

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleClick = async () => {
        try {
            if (!validatePassword(password)) throw new Error("Password must be at least 8 characters")
            if (!checkPasswordsMatch(password, passwordRepeating)) throw new Error("Passwords don't match")

            await dispatch(registerByEmail({ email, name: login, password })).unwrap()
            navigate("/account", { replace: true })
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <>
            <div className="field">
                <label>Email</label>
                <Input
                    ph={"you@example.com"}
                    value={email}
                    handleChange={ (e) => setEmail(e.target.value) }
                />
            </div>
            <div className="field">
                <label>Username</label>
                <Input
                    ph={"Choose a username"}
                    value={login}
                    handleChange={ (e) => setLogin(e.target.value) }
                />
            </div>
            <div className="field">
                <label>Password</label>
                <Input
                    ph={"At least 8 characters"}
                    value={password}
                    handleChange={ (e) => setPassword(e.target.value) }
                    type="password"
                />
            </div>
            <div className="field">
                <label>Confirm password</label>
                <Input
                    ph={"Repeat your password"}
                    value={passwordRepeating}
                    handleChange={ (e) => setPasswordRepeating(e.target.value) }
                    type="password"
                />
            </div>
            <Button
                text={"Create account"}
                variant="primary"
                handleClick={ handleClick }
            />
            <p>Already have an account? <Link to="/login">Log In</Link></p>
        </>
    )
}
