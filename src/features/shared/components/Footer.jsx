import { useNavigate } from "react-router"

function Footer() {
    const naviagte = useNavigate('')
    return (
        <footer>
            <div className="logo-footer">
                <img src="logo.png" alt="" />
                <div className="media">
                    <p>You Rest , we Code</p>
                    <p>Stay with us on social media</p>
                </div>
            </div>
            <div className="helplink">
                <div className="buttom-links">
                    <div className="buttons-container">
                        <div className="links">
                            <a onClick={() => { naviagte('/') }} >Home</a>
                        </div>
                        <div className="links">
                            <a onClick={() => { naviagte('/about') }} >About</a>
                        </div>
                        <div className="links">
                            <a onClick={() => { naviagte('/moreprojects') }} >Projects</a>
                        </div>
                        <div className="links">
                            <a onClick={() => { naviagte('/editing') }}>Build Resume</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="optional-buttons">
                <div className="button-container">
                    <h4>What's the next step?</h4>
                    <a href="" className="button" onClick={() => { naviagte('/editing') }}> Let's build a Resume </a>
                </div>
            </div>
        </footer>
    )
}

export default Footer
