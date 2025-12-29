function Opinons() {
    let card_info = [
        {
            description: 'This app transformed my generic CV into a standout professional profile in minutes. The templates are modern and the guidance is incredibly smart. Landed interviews faster than ever!',
            image: 'image-4.png',
            name: "Ahmad Wali Sharify",
            role: 'Project Manager'
        },
        {
            description: 'Incredibly intuitive and effective. From a blank page to a polished, ATS-friendly CV with zero stress. The best tool I\'ve used for my career journey. Five stars!',
            image: 'image-4.png',
            name: "Wahid Ahmad Azizi",
            role: 'Teacher of Herat University'
        },
        {
            description: 'Finally, a CV builder that understands what employers want! The expert-crafted templates and logical structure made my experience look impressive. My response rate from recruiters doubled.',
            image: 'image-4.png',
            name: "Morid Ahmad Azizi",
            role: 'Designer and Developer'
        },
    ]
    return (
        <section className="opinons">
            <h3>What other Says about this </h3>
            <div className="opinon-container">
                {card_info.map((card) => (
                    <div className="opinon">
                        <p>
                            <q>
                                {card.description}
                            </q>
                        </p>
                        <div className="break">
                            <div className="image-container">
                                <img src={card.image} alt="" />
                            </div>
                            <div className="comments">
                                <h4>{card.name}</h4>
                                <span>{card.role}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
export default Opinons
