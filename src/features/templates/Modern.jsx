import '../shared/styles/template.css'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaBirthdayCake, FaRing } from "react-icons/fa";
import { QRCodeCanvas } from "qrcode.react";
export default function Modern({ data }) {

    const cvData = {
        name: data.info.name,
        profession: data.info.profession,
        citizenship: data.info.citizenship,
        dataofbirth: data.info.dataofbirth,
        location: data.info.location,
        maritalstatus: data.info.maritalstatus,
        phone: data.info.phone,
        email: data.info.email,
        portfolio: data.info.portfolio,
        linkedin: data.info.linkedin,
        github: data.info.github
    };

    // تابع کمکی برای چاپ فقط وقتی مقدار وجود دارد
    const add = (label, value) => value ? `${label}: ${value}` : "";

    const textData = `
${add("Full Name", cvData.name)}
${add("Profession", cvData.profession)}
${add("Citizenship", cvData.citizenship)}
${add("Date of Birth", cvData.dataofbirth)}
${add("Location", cvData.location)}
${add("Marital Status", cvData.maritalstatus)}
${add("Phone", cvData.phone)}
${add("Email", cvData.email)}
${add("Portfolio Website", cvData.portfolio)}
${add("Linkedin Profile", cvData.linkedin)}
${add("Github Profile", cvData.github)}
"Created By Hyfarest CV Builder"
`.trim(); // حذف فاصله‌های اضافه

    const infoFields = [
        { icon: <FaPhoneAlt />, value: data.info?.phone },
        { icon: <FaEnvelope />, value: data.info?.email },
        { icon: <FaRing />, value: data.info?.maritalstatus },
        { icon: <FaMapMarkerAlt />, value: data.info?.location },
        { icon: <FaBirthdayCake />, value: data.info?.dataofbirth },
    ];

    const getGridColumns = (count) => {
        if (count === 1) return "1fr";
        if (count === 2) return "1fr 1fr";
        return "1fr 1fr 1fr";
    };

    const color = data.customization.color || "#00aaff";
    const showQR = data.customization.showQR ?? true; // پیش‌فرض true

    const padding = data.customization?.padding || {};
    const containerStyle = {
        paddingTop: padding.top ? `${padding.top}px` : "0px",
        paddingRight: padding.right ? `${padding.right}px` : "0px",
        paddingBottom: padding.bottom ? `${padding.bottom}px` : "0px",
        paddingLeft: padding.left ? `${padding.left}px` : "0px",
        backgroundColor: data.customization?.backgroundColor || "#fff"
    };


    return (
        <div className="resume-container" style={containerStyle}>

            {/* Sidebar */}
            <div className="sidebar-cv">
                {data.info?.image && (
                    <img src={data.info.image} alt="Profile" className="profile-img" />
                )}
                {data.info?.name && <h4>{data.info.name}</h4>}
                {data.info?.profession && <p style={{ textAlign: "center", color: "#ccc" }}>{data.info.profession}</p>}

                <h3 className="section-title">Personal Info</h3>
                {infoFields.map((item, index) =>
                    item.value && (
                        <div className="info-item" key={index}>
                            <span className="icon" style={{ background: `${color}` }}>{item.icon}</span>
                            <span>{item.value}</span>
                        </div>
                    )
                )}


                <h3 className="section-title">Skills</h3>
                {data.skills?.list?.length > 0 && (
                    data.skills.list.map((s, i) => {
                        const levelNum = Number(s.level) || 0;
                        return (
                            <div className="skill" key={i}>
                                <p>{s.name}</p>
                                <div className="skill-bar">
                                    <div className="skill-fill" style={{ width: `${(levelNum / 10) * 100}%`, background: `${color}` }}></div>
                                </div>
                            </div>
                        );
                    })
                )}

                <h3 className="section-title">Languages</h3>
                {data.languages?.list?.length > 0 && (
                    data.languages.list.map((l, i) => {
                        const levelNum = Number(l.level) || 0;
                        return (
                            <div className="skill" key={i}>
                                <p>{l.name}</p>
                                <div className="skill-bar">
                                    <div className="skill-fill" style={{ width: `${(levelNum / 10) * 100}%`, background: `${color}` }}></div>
                                </div>
                            </div>
                        );
                    })
                )}

                <h3 className="section-title">Hobbies</h3>
                {data.hoppy?.list?.length > 0 && (

                    data.hoppy.list.map((h, i) => {
                        return (
                            <div className="hobby">
                                <ul>
                                    <li key={i} style={{ color: `${color}` }}>
                                        {h.name}
                                    </li>
                                </ul>
                            </div>
                        )
                    })

                )}
                {showQR && (
                    <div className="qr-code">
                        <h3>Scan for more Info</h3>
                        <div className="qr-code-container" style={{ border: `2px solid ${color}` }}>
                            <QRCodeCanvas
                                value={textData}
                                size={90}
                                bgColor="#ffffff"
                                fgColor="#000000"
                            />
                        </div>
                    </div>
                )}


            </div>

            {/* Main Part */}
            <div className="main">
                <h1>About Me</h1>
                <p className="summray">
                    {data.summary.summray}
                </p>


                <div className="section-block">
                    {data.experience?.list?.length > 0 && (
                        <>
                            <h1>Experience</h1>
                            <div className="cv-card"
                                style={{ gridTemplateColumns: getGridColumns(data.experience.list.length), borderLeft: `3px solid ${color}` }}>
                                {data.experience.list.map((e, i) => (
                                    <div className="Waraq" key={i} style={{ borderLeft: `3px solid ${color}` }} >
                                        <p className="Waraq-title">{e.name}</p>
                                        <p className="Waraq-sub">{e.role}</p>
                                        <p className="Waraq-date">{e.dateofstart} - {e.dateofEnd}</p>
                                        <p className="Waraq-desc">{e.description}</p>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                <div className="section-block">
                    {data.education?.list?.length > 0 && (
                        <>
                            <h1>Education</h1>
                            <div className="cv-card"
                                style={{ gridTemplateColumns: getGridColumns(data.education.list.length), borderLeft: `3px solid ${color}` }}>
                                {data.education.list.map((edu, i) => (
                                    <div className="Waraq" key={i} style={{ borderLeft: `3px solid ${color}` }} >
                                        <p className="Waraq-title">{edu.name}</p>
                                        <p className="Waraq-sub">{edu.role}</p>
                                        <p className="Waraq-date">{edu.dateofstart} - {edu.dateofEnd}</p>
                                        <p className="Waraq-desc">{edu.description}</p>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                <div className="section-block">
                    {data.projects?.list?.length > 0 && (
                        <>
                            <h1>Projects</h1>
                            <div className="cv-card"
                                style={{ gridTemplateColumns: getGridColumns(data.projects.list.length), borderLeft: `3px solid ${color}` }}>

                                {data.projects.list.map((p, i) => (
                                    <div className="Waraq" key={i} style={{ borderLeft: `3px solid ${color}` }}>
                                        <p className="Waraq-title">{p.name}</p>
                                        <p className="Waraq-sub">{p.role}</p>
                                        <p className="Waraq-desc">{p.link}</p>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>


                <div className="section-block">
                    {data.achievements?.list?.length > 0 && (
                        <>
                            <h1>Achivement</h1>
                            <div className="cv-card"
                                style={{ gridTemplateColumns: getGridColumns(data.achievements.list.length), borderLeft: `3px solid ${color}` }}>

                                {data.achievements.list.map((a, i) =>
                                    <div className="Waraq" key={i} style={{ borderLeft: `3px solid ${color}` }}>
                                        <p className="Waraq-title">{a.name}</p>
                                        <p className="Waraq-sub">{a.issue}</p>
                                        <p className="Waraq-desc">{a.year}</p>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
                <div className="section-block">
                    {data.certificates?.list?.length > 0 && (
                        <>
                            <h1>Certificates</h1>
                            <div className="cv-card"
                                style={{ gridTemplateColumns: getGridColumns(data.certificates.list.length), borderLeft: `3px solid ${color}` }}>

                                {data.certificates.list.map((c, i) =>
                                    <div className="Waraq" key={i} style={{ borderLeft: `3px solid ${color}` }}>
                                        <p className="Waraq-title">{c.name}</p>
                                        <p className="Waraq-sub">{c.issue}</p>
                                        <p className="Waraq-desc">{c.year}</p>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>


            </div>

        </div>
    );
}







