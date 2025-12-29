import React from 'react'

function Summray({ onChange }) {
    const handleChange = (e) => {
        onChange({ [e.target.name]: e.target.value });
    };
    return (
        <details>
            <summary>Summray</summary>
            <div className="one-clo design">
                <textarea placeholder="Write a short summary of yourself." rows={3} name='summray' onChange={handleChange} />
            </div>
        </details>
    )
}

export default Summray
