import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import '../../../shared/styles/style.css'
import "react-toastify/dist/ReactToastify.css";
const Hoppy = ({onChange}) => {
    const [skills, setSkills] = useState([]);

    const addSkill = () => {
        setSkills([...skills, { id: Date.now(), name: "", submitted: false }]);
    };

    const updateSkill = (id, field, value) => {
        if (field === "name") {
            if (value === "") {
                setSkills(skills.map(skill =>
                    skill.id === id ? { ...skill, [field]: value } : skill
                ));
                return;
            }
        }

        setSkills(skills.map(skill =>
            skill.id === id ? { ...skill, [field]: value } : skill
        ));
    };

    const deleteSkill = (id) => {
        setSkills(skills.filter(skill => skill.id !== id));
    };

    const submitSkill = (id) => {
        setSkills(skills.map(skill =>
            skill.id === id ? { ...skill, submitted: true } : skill
        ));
    };

    useEffect(() => {
        onChange({ list: skills });
    }, [skills]);
    return (

        <details>
            <summary>Hobby</summary>

            {skills.map(skill => (
                <div className="skill-part"
                    style={{
                        backgroundColor: skill.submitted ? "#d4fcd4" : "rgba(247, 245, 245, 0.51)",

                    }}>

                    <div className="skill-inputs">
                        <input
                            type="text" placeholder="Hobby" value={skill.name} disabled={skill.submitted}
                            onChange={(e) => updateSkill(skill.id, "name", e.target.value)} />
                    </div>
                    <div className="skill-button">
                        {!skill.submitted && (<button onClick={() => submitSkill(skill.id)} className="submit">
                            Submit
                        </button>)}
                        <button onClick={() => deleteSkill(skill.id)} className="danger">Delete</button>
                    </div>
                </div>
            ))}

            <button onClick={addSkill} className="add-btn">
                Add Hobby
            </button>
            <ToastContainer position="top-right" autoClose={3000} />
        </details>


    );
};

export default Hoppy;
