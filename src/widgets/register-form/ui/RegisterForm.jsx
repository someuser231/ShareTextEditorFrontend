import "./RegisterForm.css"
import { RegisterByEmail } from "@/features/register-by-email"

export function RegisterForm() {
    return (
        <div className="auth-layout">
            <div className="auth-panel">
                <div className="auth-panel-logo">Share<span>Text</span></div>
                <div className="auth-panel-tagline">Write together,<br/>seamlessly.</div>
            </div>
            <div className="auth-form-side">
                <h1>Create account</h1>
                <p>Fill in your details to get started</p>
                <RegisterByEmail/>
            </div>
        </div>
    )
}
