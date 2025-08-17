import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSyncAlt, FaChartBar, FaFlask } from 'react-icons/fa';
import '../../../App.css';

const InkModeOptions = () => {
  const navigate = useNavigate();

  return (
    <div className="fullscreen-bg d-flex justify-content-center align-items-center flex-column text-center">
      <div className="text-white mb-5">
  <h2 className="app-title d-flex justify-content-center align-items-center gap-2">
    <FaFlask size={30} className="mb-1" />
    NanoInk 
  </h2>
  <h2 className="text-white fw-normal">Formulation Assistant</h2>
</div>


      <div className="glass-option p-3 mb-4 d-flex align-items-center gap-3" role="button"
        onClick={() => navigate('/ink/closed-loop')}>
        <FaSyncAlt size={26} />
        <span className="fs-5">Closed-Loop Control</span>
      </div>

      <div className="glass-option p-3 d-flex align-items-center gap-3" role="button"
        onClick={() => navigate('/ink/recommender')}>
        <FaChartBar size={26} />
        <span className="fs-5">Recommender System</span>
      </div>
    </div>
  );
};

export default InkModeOptions;
