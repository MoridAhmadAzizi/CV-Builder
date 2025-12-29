import { Link } from "react-router"

function About() {
    return (
        <section className="about">
            <div className="info-part">
                <h3 className="mato">Build your prefect Rsume and win the interview</h3>
                <p className="info">Build a professional, ATS-friendly resume with modern templates and live previews. Get hired faster.</p>
                <Link to='/editing'>
                    <div className="test">
                        <a href="" className="button">Build Your Resume</a>
                    </div>
                </Link>
            </div>
            <div className="info-img">
                <img src="Image-1.png" alt="image" />
            </div>
        </section>
    )
}

export default About
