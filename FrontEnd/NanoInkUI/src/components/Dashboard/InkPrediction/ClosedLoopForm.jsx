import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { runClosedLoopGPT } from '../../../api/api';
import '../../../App.css';

const ClosedLoopForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    material: '',
    initialFluence: '',
    scanSpeed: '',
    targetSize: '',
    targetAbsorbance: '',
    estimatedTime: '',
    maxRetries: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    const numericFields = [
      'initialFluence',
      'scanSpeed',
      'targetSize',
      'targetAbsorbance',
      'estimatedTime',
      'maxRetries'
    ];

    setFormData({
      ...formData,
      [name]: numericFields.includes(name) ? parseFloat(value) : value
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await runClosedLoopGPT(formData);
      console.log("GPT Recommendation:", response.data);

      localStorage.setItem("closedLoopGPTResult", JSON.stringify(response.data));
      navigate('/ink/closed-loop/result', { state: response.data }); // or another route you prefer
    } catch (err) {
      console.error("Closed Loop GPT failed:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to get recommendation");
    }
  };

  return (
    <div className="fullscreen-bg d-flex justify-content-center align-items-center flex-column text-center">
      <div className="recommender-card p-4">
        <h4 className="text-dark mb-3">NanoInk Closed Loop Assistant</h4>
        {error && <p className="text-danger">{error}</p>}
        <form onSubmit={handleSubmit}>

          <select className="form-select mb-3" name="material" onChange={handleChange} required>
            <option value="">Select Material</option>
            <option value="Silver">Silver</option>
            <option value="Copper">Copper</option>
            <option value="Magnesium">Magnesium</option>
          </select>

          <input
            className="form-control mb-3"
            type="number"
            name="initialFluence"
            placeholder="Initial Fluence (J/cm²)"
            step="any"
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            type="number"
            name="scanSpeed"
            placeholder="Scan Speed (mm/s)"
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            type="number"
            name="targetSize"
            placeholder="Target Size (nm)"
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            type="number"
            name="targetAbsorbance"
            placeholder="Target Absorbance"
            step="0.01"
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            type="number"
            name="estimatedTime"
            placeholder="Estimated Time (s)"
            onChange={handleChange}
            required
          />

          <input
            className="form-control mb-3"
            type="number"
            name="maxRetries"
            placeholder="Max Retries"
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn btn-primary w-100">Run Closed Loop</button>
        </form>
      </div>
    </div>
  );
};

export default ClosedLoopForm;
