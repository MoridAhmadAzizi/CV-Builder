import React, { useState, useEffect } from "react";
import '../../../shared/styles/style.css'
import "react-toastify/dist/ReactToastify.css";

const Experiense = ({ customization = {}, onChange }) => {
  const [padding, setPadding] = useState(customization.padding || {});
  const [color, setColor] = useState(customization.color || "#000000");
  const [showQR, setShowQR] = useState(customization.showQR ?? true);

  // وقتی هر مقداری تغییر کرد، به parent ارسال شود
  useEffect(() => {
    onChange({
      color,
      showQR,
      padding
    });
  }, [color, showQR, padding, onChange]);

  const handlePaddingChange = (side, value) => {
    setPadding(prev => ({
      ...prev,
      [side]: value
    }));
  };

  return (
    <details>
      <summary>Customization</summary>

      <div className="input-container">
        <label>Font color</label>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />

        <label>Show QR Code</label>
        <input
          type="checkbox"
          checked={showQR}
          onChange={(e) => setShowQR(e.target.checked)}
        />
      </div>

      <div className="input-container">
        <label>Padding Top (px)</label>
        <input
          type="number"
          min="0"
          value={padding.top || ''}
          onChange={(e) => handlePaddingChange("top", e.target.value)}
        />
      </div>

      <div className="input-container">
        <label>Padding Right (px)</label>
        <input
          type="number"
          min="0"
          value={padding.right || ''}
          onChange={(e) => handlePaddingChange("right", e.target.value)}
        />
      </div>

      <div className="input-container">
        <label>Padding Bottom (px)</label>
        <input
          type="number"
          min="0"
          value={padding.bottom || ''}
          onChange={(e) => handlePaddingChange("bottom", e.target.value)}
        />
      </div>

      <div className="input-container">
        <label>Padding Left (px)</label>
        <input
          type="number"
          min="0"
          value={padding.left || ''}
          onChange={(e) => handlePaddingChange("left", e.target.value)}
        />
      </div>
    </details>
  );
};

export default Experiense;
