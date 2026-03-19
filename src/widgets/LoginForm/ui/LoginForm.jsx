import "./LoginForm.css"
import { AuthByCredentials } from "@/features/auth-by-credentials";
import { AuthWithGoogle } from "@/features/auth-with-google";
import { SeparatorOr } from "@/shared/ui";

export function LoginForm() {
    return (
        <div className="loginform">
            <div>
                <h1>Welcome! <br/> Who are you?</h1>
                <hr/>
            </div>
            <AuthByCredentials/>
            <SeparatorOr/>
            <AuthWithGoogle/>
        </div>
    )
}