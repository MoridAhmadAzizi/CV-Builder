import Header from '../shared/components/Header'
import Footer from '../shared/components/Footer'
import { Link } from 'react-router'
function about() {
    let card_info = [
        {
            icon: "fa-solid fa-toolbox",
            title: 'All-in-One',
            description: 'Build resumes, portfolios, and more with one flexible platform.'
        },
        {
            icon: "fa-solid fa-shapes",
            title: 'Flexible & Customizable',
            description: 'Choose templates, adjust layouts, and personalize every detail.'
        },
        {
            icon: "fa-solid fa-rocket",
            title: 'Future-Ready',
            description: 'Easily expand with new career tools, AI integrations, and features.'
        }
    ]
    return (
        <>
            <Header />
            <main className='about-container'>
                <div className='about-content'>
                    <h3>About Hyfarest</h3>
                    <p>Hyfarest is your all-in-one professional toolkit,
                        designed to help you create resumes, portfolios,
                        and other career tools with ease. Build, polish,
                        and shine—everything from one workspace.</p>
                    <button>Get Started</button>
                </div>

            </main>
            <section className="about-cards">
                <div className="card-container">
                    {card_info.map((card) => (
                        <div className="card">
                            <i className={card.icon}></i>
                            <h2>{card.title}</h2>
                            <p>{card.description}</p>
                        </div>
                    ))}
                </div>
            </section>
            <section className='about-info'>
                <div className='about-info-content'>
                    <h3>Why Hafarest CV Builder</h3>
                    <p>Hyfarest combines a simple, intuitive interface with powerful features
                        to help professionals of all levels. Whether you're crafting your first resume
                        or designing a portfolio,
                        Hyfarest makes it fast, flexible, and future-ready.</p>
                        <div className='test'>
                        <Link to='/editing'>
                            <a href='' className='button'>Explore Features</a>
                        </Link>
                        </div>
                </div>
                <div className='about-info-image'>
                    <img src="image-2.webp" alt="" />
                </div>
            </section>
            <Footer />
        </>
    )
}

export default about
