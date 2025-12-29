function Cards() {
    let card_info = [
        {
            icon: "fa-solid fa-file-pdf",
            title: 'Instant PDF Export',
            description: 'Generate and download your resume instantly in a high-quality PDF, ready for immediate submission.'
        },
        {
            icon: "fa-solid fa-shield-halved",
            title: 'ATS-Friendly',
            description: 'Optimize your resume to pass Applicant Tracking Systems with templates designed to get seen by recruiters.'
        },
        {
            icon: "fas fa-file-alt",
            title: 'Modern Templates',
            description: 'Choose from a curated collection of professionally designed templates that make your resume stand out.'
        }
    ]
    return (
        <section className="cards">
            <h3>Why Choosing Hyfarest CV Builder?</h3>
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
    )
}
export default Cards
