import React, { useState, useRef, useCallback } from 'react';

function Info({ onChange }) {
  const [info, setInfo] = useState({
    name: '',
    profession: '',
    citizenship: '',
    dataofbirth: '',
    location: '',
    maritalstatus: '',
    phone: '',
    email: '',
    portfolio: '',
    linkedin: '',
    github: '',
    image: '',
    imageFile: null
  });

  const fileInputRef = useRef(null);
  
  // استفاده از useCallback برای تابع onChange داخلی
  const handleInternalChange = useCallback((newInfo) => {
    if (onChange) {
      onChange(newInfo);
    }
  }, [onChange]);

  const handleChange = (e) => {
    const { name, type, files, value } = e.target;

    setInfo(prev => {
      let newInfo;
      
      if (type === 'file') {
        const file = files[0];
        const url = file ? URL.createObjectURL(file) : '';
        newInfo = {
          ...prev,
          [name]: url,
          [`${name}File`]: file || null
        };
      } else {
        newInfo = {
          ...prev,
          [name]: value
        };
      }
      
      // فراخوانی onChange بعد از به‌روزرسانی state
      setTimeout(() => handleInternalChange(newInfo), 0);
      
      return newInfo;
    });
  };

  const handleRemoveImage = () => {
    setInfo(prev => {
      const newInfo = {
        ...prev,
        image: '',
        imageFile: null
      };
      
      // فراخوانی onChange بعد از به‌روزرسانی state
      setTimeout(() => handleInternalChange(newInfo), 0);
      
      return newInfo;
    });
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <details>
      <summary>Personal Information</summary>
      <div className="two-clo design">
        <label>Full name</label>
        <input type="text" name="name" value={info.name} onChange={handleChange} />

        <label>Profession</label>
        <input type="text" name="profession" value={info.profession} onChange={handleChange} />

        <label>Citizenship</label>
        <input type="text" name="citizenship" value={info.citizenship} onChange={handleChange} />

        <label>Date of Birth</label>
        <input type="date" name="dataofbirth" value={info.dataofbirth} onChange={handleChange} />

        <label>Location</label>
        <input type="text" name="location" value={info.location} onChange={handleChange} />

        <label>Marital Status</label>
        <input type="text" name="maritalstatus" value={info.maritalstatus} onChange={handleChange} />

        <label>Phone</label>
        <input type="text" name="phone" value={info.phone} onChange={handleChange} />

        <label>Email</label>
        <input type="email" name="email" value={info.email} onChange={handleChange} />

        <label>Portfolio Website</label>
        <input type="text" name="portfolio" value={info.portfolio} onChange={handleChange} />

        <label>Linkedin Profile</label>
        <input type="text" name="linkedin" value={info.linkedin} onChange={handleChange} />

        <label>Github Profile</label>
        <input type="text" name="github" value={info.github} onChange={handleChange} />

        <label>Profile Image</label>
        <input
          type="file"
          name="image"
          ref={fileInputRef}
          onChange={handleChange}
          accept="image/*"
        />

        {info.image && (
          <div style={{ marginTop: '5px', display: 'flex', alignItems: 'center' }}>
            <img
              src={info.image}
              alt="Profile Preview"
              style={{ width: '105px', height: '120px', borderRadius: '5px', objectFit: 'cover' }}
            />
            <button
              type="button"
              onClick={handleRemoveImage}
              style={{ 
                marginLeft: '10px', 
                padding: '.5rem', 
                cursor: 'pointer', 
                width: '110px', 
                color: 'white', 
                background: 'blue', 
                fontWeight: '700', 
                borderRadius: '.5rem', 
                border: 'none' 
              }}
            >
              Remove Image
            </button>
          </div>
        )}
      </div>
    </details>
  );
}

export default Info;