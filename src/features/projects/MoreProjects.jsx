import Header from '../shared/components/Header'
import Footer from '../shared/components/Footer'
function MoreProjects() {
    return (
        <>
            <Header />
            <main className='about-container'>
                <div className='about-content'>
                    <h3>More Projects From Our Team</h3>
                    <p>
                        Explore a selection of additional projects crafted by our talented team. Each project
                        reflects our dedication to quality,
                        creativity, and problem-solving.Hope these works inspire you and provide
                        valuable insight into the solutions we create.</p>
                    <div>
                        <button>Explore WebSite</button>
                    </div>

                </div>
            </main>
            <section className='projects'>
                <div className='project-card'>
                    <div className='project-image'>
                        <img src="image-3.png" alt="" />
                    </div>
                    <div className='project-content'>
                        <h2>Example Projects</h2>
                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Atque porro, veniam est
                            et modi voluptatibus nesciunt fuga id molestias nam!</p>
                        <button>Visit Online</button>
                    </div>
                </div>
                <div className='project-card'>
                    <div className='project-image'>
                        <img src="image-3.png" alt="" />
                    </div>
                    <div className='project-content'>
                        <h2>Example Projects</h2>
                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Atque porro, veniam est
                            et modi voluptatibus nesciunt fuga id molestias nam!</p>
                        <button>Visit Online</button>
                    </div>
                </div>
                <div className='project-card'>
                    <div className='project-image'>
                        <img src="image-3.png" alt="" />
                    </div>
                    <div className='project-content'>
                        <h2>Example Projects</h2>
                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Atque porro, veniam est
                            et modi voluptatibus nesciunt fuga id molestias nam!</p>
                        <button>Visit Online</button>
                    </div>
                </div>
                <div className='project-card'>
                    <div className='project-image'>
                        <img src="image-3.png" alt="" />
                    </div>
                    <div className='project-content'>
                        <h2>Example Projects</h2>
                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Atque porro, veniam est
                            et modi voluptatibus nesciunt fuga id molestias nam!</p>
                        <button>Visit Online</button>
                    </div>
                </div>
      
            </section>
            <Footer />
        </>
    )
}

export default MoreProjects
