import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaFlask, FaBatteryFull, FaTint } from 'react-icons/fa';
import '../../App.css';

const ModeSelector = () => {
  const navigate = useNavigate();

  return (
    <div className="fullscreen-bg d-flex justify-content-center align-items-center flex-column text-center">
      {/* Logo and Title */}
      <div className="text-white mb-5">
  <h2 className="app-title d-flex justify-content-center align-items-center gap-2">
    <FaFlask size={30} className="mb-1" />
    NanoInk
  </h2>
  <h2 className="text-white fw-normal">Formulation Assistant</h2>
</div>


      {/* Mode Selection Buttons */}
      <div className="d-flex flex-column gap-4 w-100 px-3" style={{ maxWidth: '400px' }}>
        {/* Battery Prediction */}
        <div className="glass-option p-3 d-flex align-items-center gap-3" role="button"
          onClick={() => navigate('/battery/options')}>
          <FaBatteryFull size={28} />
          <span className="fs-5">Battery Properties Prediction</span>
        </div>

        {/* Ink Prediction */}
        <div className="glass-option p-3 d-flex align-items-center gap-3" role="button"
          onClick={() => navigate('/ink/options')}>
          <FaTint size={28} />
          <span className="fs-5">Ink Properties Prediction</span>
        </div>
      </div>
    </div>
  );
};

export default ModeSelector;
