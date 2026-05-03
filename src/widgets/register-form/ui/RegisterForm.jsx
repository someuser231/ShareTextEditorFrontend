import "./RegisterForm.css"
import { SeparatorOr } from "@/shared/ui"
import { RegisterByEmail } from "@/features/register-by-email"

export function RegisterForm() {
    return (
        <div className="registerfrom">
            <div>
                <h1>Join Us!</h1>
                <hr/>
            </div>
            <RegisterByEmail/>
            <SeparatorOr/>
        </div>
    )
}
