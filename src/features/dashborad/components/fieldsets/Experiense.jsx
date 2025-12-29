import React, { useState , useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import '../../../shared/styles/style.css'
import "react-toastify/dist/ReactToastify.css";
const Experiense = ({onChange}) => {
    const [skills, setSkills] = useState([]);

    const addSkill = () => {
        setSkills([...skills, { id: Date.now(), name: "", role: "", dateofstart: "", dateofEnd: "", description: "", submitted: false }]);
    };

    const updateSkill = (id, field, value) => {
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
            <summary>Experiense</summary>

            {skills.map(skill => (
                <div className="skill-part"
                    style={{
                        backgroundColor: skill.submitted ? "#d4fcd4" : "rgba(250, 250, 250, 0.76)",

                    }}>

                    <div className="experiense-inputs">
                        <input
                            type="text" placeholder="Role" value={skill.name} disabled={skill.submitted}
                            onChange={(e) => updateSkill(skill.id, "name", e.target.value)} />
                        <input
                            type="text" placeholder="Company"
                            value={skill.level} disabled={skill.submitted}
                            onChange={(e) => updateSkill(skill.id, "role", e.target.value)} />
                        <input
                            type="date"
                            value={skill.dateofstart} disabled={skill.submitted}
                            onChange={(e) => updateSkill(skill.id, "dateofstart", e.target.value)} />
                        <input
                            type="date"
                            value={skill.dateofEnd} disabled={skill.submitted}
                            onChange={(e) => updateSkill(skill.id, "dateofEnd", e.target.value)} />
                        <input
                            type="text" placeholder="Discription"
                            value={skill.description} disabled={skill.submitted}
                            onChange={(e) => updateSkill(skill.id, "description", e.target.value)} />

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
                Add Experiense
            </button>
            <ToastContainer position="top-right" autoClose={3000} />
        </details>


    );
};

export default Experiense;
