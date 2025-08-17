import React, { useEffect, useState } from 'react';
import '../../../App.css';

const InkRecommenderResult = () => {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("inkRecommendation");
    if (stored) {
      setResult(JSON.parse(stored));
    }
  }, []);

  if (!result) {
    return (
      <div className="fullscreen-bg d-flex justify-content-center align-items-center text-center">
        <div className="result-card p-4">
          <h5 className="text-danger">No result available. Please submit the form again.</h5>
        </div>
      </div>
    );
  }

  return (
    <div className="fullscreen-bg d-flex justify-content-center align-items-center text-center">
      <div className="result-card p-4">
        <h5 className="text-primary mb-3">Ink Formulation Assistant</h5>
        <h4 className="mb-3">AI-Recommended Parameters</h4>

        <div className="text-start">
          <p><strong>Laser Fluence:</strong> <span className="text-dark">{result.laserFluence} J/cm²</span></p>
          <p><strong>Pulse Width:</strong> <span className="text-dark">{result.pulseWidth} fs</span></p>
          <p><strong>Hatch Spacing:</strong> <span className="text-dark">{result.hatchSpacing} µm</span></p>
          <p><strong>Scan Speed:</strong> <span className="text-dark">{result.scanSpeed} mm/s</span></p>
          <p><strong>Repetition Rate:</strong> <span className="text-dark">{result.repetitionRate} Hz</span></p>
          <p><strong>Estimated Ablation Time:</strong> <span className="text-dark">{result.estimatedAblationTime} min</span></p>
        </div>
      </div>
    </div>
  );
};

export default InkRecommenderResult;
