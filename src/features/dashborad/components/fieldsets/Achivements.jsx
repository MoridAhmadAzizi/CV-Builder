import React, { useState, useCallback } from "react";
import { ToastContainer, toast } from "react-toastify";
import '../../../shared/styles/style.css'
import "react-toastify/dist/ReactToastify.css";

const Experiense = ({ onChange }) => {
    const [skills, setSkills] = useState([]);
    
    // تابعی برای افزودن مهارت جدید
    const addSkill = () => {
        const newSkill = { 
            id: Date.now() + Math.random(), // استفاده از ترکیب timestamp و random برای id منحصربفرد
            name: "", 
            issue: "", 
            year: "", 
            submitted: false 
        };
        
        setSkills(prevSkills => [...prevSkills, newSkill]);
    };

    // تابع بهینه‌شده برای به‌روزرسانی مهارت
    const updateSkill = useCallback((id, field, value) => {
        setSkills(prevSkills => 
            prevSkills.map(skill =>
                skill.id === id ? { ...skill, [field]: value } : skill
            )
        );
    }, []);

    // تابع برای حذف مهارت
    const deleteSkill = useCallback((id) => {
        setSkills(prevSkills => prevSkills.filter(skill => skill.id !== id));
        toast.success("Achievement deleted successfully!");
    }, []);

    // تابع برای ثبت (submit) مهارت
    const submitSkill = useCallback((id) => {
        setSkills(prevSkills => 
            prevSkills.map(skill =>
                skill.id === id ? { ...skill, submitted: true } : skill
            )
        );
        toast.success("Achievement submitted successfully!");
    }, []);

    // تابع برای ارسال داده‌ها به والد - با useCallback
    const handleChange = useCallback((currentSkills) => {
        if (onChange) {
            onChange({ list: currentSkills });
        }
    }, [onChange]);

    // فراخوانی onChange هنگام تغییر skills - بهینه‌شده
    React.useEffect(() => {
        handleChange(skills);
    }, [skills, handleChange]);

    // تابع برای فعال‌سازی مجدد یک مهارت ثبت شده
    const editSkill = useCallback((id) => {
        setSkills(prevSkills => 
            prevSkills.map(skill =>
                skill.id === id ? { ...skill, submitted: false } : skill
            )
        );
    }, []);

    return (
        <details>
            <summary>Achievements</summary>

            {skills.length === 0 ? (
                <div className="empty-state">
                    <p>No achievements added yet. Click "Add Achievements" to get started.</p>
                </div>
            ) : (
                skills.map(skill => (
                    <div 
                        key={skill.id} // اضافه کردن key برای بهینه‌سازی رندر
                        className="skill-part"
                        style={{
                            backgroundColor: skill.submitted ? "#d4fcd4" : "rgba(250, 250, 250, 0.76)",
                            marginBottom: "15px",
                            padding: "15px",
                            borderRadius: "8px",
                            border: skill.submitted ? "2px solid #4CAF50" : "1px solid #ddd"
                        }}
                    >
                        <div className="experiense-inputs">
                            <input
                                type="text" 
                                placeholder="Achievement title" 
                                value={skill.name} 
                                disabled={skill.submitted}
                                onChange={(e) => updateSkill(skill.id, "name", e.target.value)}
                                className={skill.submitted ? "submitted-input" : ""}
                            />

                            <input 
                                type="text" 
                                placeholder="Description" 
                                value={skill.issue}
                                disabled={skill.submitted} 
                                onChange={(e) => updateSkill(skill.id, "issue", e.target.value)}
                                className={skill.submitted ? "submitted-input" : ""}
                            />

                            <input
                                type="text" 
                                placeholder="Year / Date" 
                                value={skill.year} 
                                disabled={skill.submitted}
                                onChange={(e) => updateSkill(skill.id, "year", e.target.value)}
                                className={skill.submitted ? "submitted-input" : ""}
                            />
                        </div>
                        
                        <div className="skill-button" style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
                            {skill.submitted ? (
                                <>
                                    <button 
                                        onClick={() => editSkill(skill.id)} 
                                        className="edit-btn"
                                        style={{
                                            background: "#FFA500",
                                            color: "white",
                                            border: "none",
                                            padding: "8px 16px",
                                            borderRadius: "4px",
                                            cursor: "pointer"
                                        }}
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        onClick={() => deleteSkill(skill.id)} 
                                        className="danger"
                                        style={{
                                            background: "#dc3545",
                                            color: "white",
                                            border: "none",
                                            padding: "8px 16px",
                                            borderRadius: "4px",
                                            cursor: "pointer"
                                        }}
                                    >
                                        Delete
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button 
                                        onClick={() => submitSkill(skill.id)} 
                                        className="submit"
                                        style={{
                                            background: "#4CAF50",
                                            color: "white",
                                            border: "none",
                                            padding: "8px 16px",
                                            borderRadius: "4px",
                                            cursor: "pointer"
                                        }}
                                    >
                                        Submit
                                    </button>
                                    <button 
                                        onClick={() => deleteSkill(skill.id)} 
                                        className="danger"
                                        style={{
                                            background: "#dc3545",
                                            color: "white",
                                            border: "none",
                                            padding: "8px 16px",
                                            borderRadius: "4px",
                                            cursor: "pointer"
                                        }}
                                    >
                                        Delete
                                    </button>
                                </>
                            )}
                        </div>
                        
                        {skill.submitted && (
                            <div style={{
                                marginTop: "10px",
                                color: "#4CAF50",
                                fontSize: "0.9em",
                                fontWeight: "bold"
                            }}>
                                ✓ Submitted
                            </div>
                        )}
                    </div>
                ))
            )}

            <button 
                onClick={addSkill} 
                className="add-btn"
                style={{
                    background: "#007bff",
                    color: "white",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    marginTop: "20px",
                    width: "100%"
                }}
            >
                + Add Achievement
            </button>
            
            <ToastContainer 
                position="top-right" 
                autoClose={3000} 
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
        </details>
    );
};

export default Experiense;