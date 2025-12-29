import React, { useState , useEffect} from "react";
import { ToastContainer, toast } from "react-toastify";
import '../../../shared/styles/style.css'
import "react-toastify/dist/ReactToastify.css";
const Skills = ({onChange}) => {
    const [skills, setSkills] = useState([]);

    const addSkill = () => {
        setSkills([...skills, { id: Date.now(), name: "", level: "", submitted: false }]);
    };

    const updateSkill = (id, field, value) => {
        if (field === "level") {
            if (value === "") {
                setSkills(skills.map(skill =>
                    skill.id === id ? { ...skill, [field]: value } : skill
                ));
                return;
            }

            const numberValue = Number(value);
            const isInteger = Number.isInteger(numberValue);

            if (!isInteger) {
                toast.warn("Please enter an integer number only.");
                return;
            }

            if (numberValue < 1 || numberValue > 10) {
                toast.error("Please enter a number between 1 and 10.");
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
            <summary>
                <span>Skills</span>
            </summary>

            {skills.map(skill => (
                <div className="skill-part"
                    style={{
                        backgroundColor: skill.submitted ? "#d4fcd4" : "rgba(247, 245, 245, 0.51)",

                    }}>

                    <div className="skill-inputs">
                        <input
                            type="text"
                            placeholder="Skill name"
                            value={skill.name}
                            disabled={skill.submitted}
                            onChange={(e) => updateSkill(skill.id, "name", e.target.value)} />
                        <input
                            type="number"
                            placeholder="Level (1-10)"
                            value={skill.level}
                            disabled={skill.submitted}
                            onChange={(e) => updateSkill(skill.id, "level", e.target.value)} />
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
                Add Skill
            </button>
        </details>

    );
};

export default Skills;
