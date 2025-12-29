import { Link } from "react-router"

function MoreInfo() {
    return (
        <section className="moreinfo">
            <div className="more-img">
                <img src="image-3.png" alt="image" />
            </div>
            <div className="moreinfo-part">
                <div className="information">
                    <h3>See Your Resume Come to Life</h3>
                    <p className="moreinfo">Our intuitive live preview updates in real-time as you type, ensuring you always know how your resume will look. No more guesswork, just perfect results.
                    </p>
                    <Link to='/editing'>
                        <div className="test">
                                <a href="" className="button">Build Your Resume</a>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default MoreInfo
