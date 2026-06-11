import "./LoginForm.css"
import { AuthByCredentials } from "@/features/auth-by-credentials"

export function LoginForm() {
    return (
        <div className="auth-layout">
            <div className="auth-panel">
                <div className="auth-panel-logo">Share<span>Text</span></div>
                <div className="auth-panel-tagline">Write together,<br/>seamlessly.</div>
            </div>
            <div className="auth-form-side">
                <h1>Welcome back</h1>
                <p>Sign in to your account to continue</p>
                <AuthByCredentials/>
            </div>
        </div>
    )
}
