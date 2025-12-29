import { Link } from 'react-router'
function Build() {
    return (
        <section className="build-part">
            <h3>Ready to Land Your Dream Job?</h3>
            <Link to='/editing'>
                <a href="" className="button">
                    Start Building Now
                </a>
            </Link>
        </section>
    )
}

export default Build
