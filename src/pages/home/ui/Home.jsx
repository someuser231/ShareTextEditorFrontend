import "./Home.css"
import { Link, Navigate } from "react-router"
import { useSelector } from "react-redux"
import { getUserToken } from "@/entities/user"
import IconEdit    from "@/shared/assets/icons/edit.svg?react"
import IconGlobe   from "@/shared/assets/icons/globe.svg?react"
import IconHistory from "@/shared/assets/icons/history.svg?react"

export function Home() {
    const token = useSelector(getUserToken)
    if (token) return <Navigate to="/account" replace/>

    return (
        <div className="home-root">
            <nav className="home-nav">
                <div className="home-brand"><span>Share</span><span>Text</span></div>
                <div className="home-nav-links">
                    <Link to="/login" className="home-nav-link">Sign in</Link>
                    <Link to="/register" className="home-nav-cta">Get started</Link>
                </div>
            </nav>

            <section className="home-hero">
                <div className="home-hero-bg"/>
                <div className="home-hero-inner">
                    <p className="home-kicker">Collaborative markdown editor</p>
                    <h1 className="home-title">Write together,<br/>seamlessly.</h1>
                    <p className="home-subtitle">
                        Real-time editing, version history, and access control —
                        everything you need to write and collaborate without friction.
                    </p>
                    <div className="home-cta">
                        <Link to="/register" className="home-btn-primary">Get started for free</Link>
                        <Link to="/login"    className="home-btn-ghost">Sign in</Link>
                    </div>
                </div>
            </section>

            <section className="home-features">
                <div className="home-feature">
                    <div className="home-feature-icon"><IconEdit/></div>
                    <h3>Markdown editor</h3>
                    <p>Write with syntax highlighting and a clean, distraction-free interface optimised for focus.</p>
                </div>
                <div className="home-feature">
                    <div className="home-feature-icon"><IconGlobe/></div>
                    <h3>Share & collaborate</h3>
                    <p>Invite friends, control access per document, and work on the same file from any device.</p>
                </div>
                <div className="home-feature">
                    <div className="home-feature-icon"><IconHistory/></div>
                    <h3>Version history</h3>
                    <p>Every save creates a named snapshot. Browse history and restore any previous version instantly.</p>
                </div>
            </section>

            <footer className="home-footer">
                <span>ShareText</span>
            </footer>
        </div>
    )
}
