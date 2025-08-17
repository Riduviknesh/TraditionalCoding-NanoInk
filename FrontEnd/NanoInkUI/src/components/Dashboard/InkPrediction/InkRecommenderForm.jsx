import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getInkRecommendation } from '../../../api/api';
import '../../../App.css';

const InkRecommenderForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    material: '',
    targetSize: '',
    concentration: '',
    viscosity: '',
    surfaceArea: '',
    conductivity: 'High',
    shape: 'Spherical',
    toleranceSize: '',
    toleranceConc: '',
    toleranceViscosity: '',
    toleranceSurface: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await getInkRecommendation(formData);
      console.log("AI Recommendation:", response.data);

      localStorage.setItem("inkRecommendation", JSON.stringify(response.data));
      navigate('/ink/recommender/results');
    } catch (err) {
      console.error("Recommendation failed:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Recommendation failed");
    }
  };

  return (
    <div className="fullscreen-bg d-flex justify-content-center align-items-center flex-column text-center">
      <div className="recommender-card p-4">
        <h4 className="text-dark mb-3">Ink Formulation Assistant</h4>
        {error && <p className="text-danger">{error}</p>}
        <form onSubmit={handleSubmit}>

          {/* Material */}
          <select className="form-select mb-3" name="material" onChange={handleChange} required>
            <option value="">Select Material</option>
            <option value="Silver">Silver</option>
            <option value="Copper">Copper</option>
            <option value="Magnesium">Magnesium</option>
          </select>

          {/* Size & Tolerance */}
          <div className="row mb-2">
            <div className="col">
              <input
                className="form-control"
                name="targetSize"
                placeholder="Target Size (nm)"
                onChange={handleChange}
                required
              />
            </div>
            <div className="col">
              <input
                className="form-control"
                name="toleranceSize"
                placeholder="Tolerance Size"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Concentration & Tolerance */}
          <div className="row mb-2">
            <div className="col">
              <input
                className="form-control"
                name="concentration"
                placeholder="Concentration (%)"
                onChange={handleChange}
                required
              />
            </div>
            <div className="col">
              <input
                className="form-control"
                name="toleranceConc"
                placeholder="Tolerance Conc"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Viscosity & Tolerance */}
          <div className="row mb-2">
            <div className="col">
              <input
                className="form-control"
                name="viscosity"
                placeholder="Viscosity (Pa·s)"
                onChange={handleChange}
                required
              />
            </div>
            <div className="col">
              <input
                className="form-control"
                name="toleranceViscosity"
                placeholder="Tolerance Viscosity"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Surface Area & Tolerance */}
          <div className="row mb-3">
            <div className="col">
              <input
                className="form-control"
                name="surfaceArea"
                placeholder="Surface Area (m²/g)"
                onChange={handleChange}
                required
              />
            </div>
            <div className="col">
              <input
                className="form-control"
                name="toleranceSurface"
                placeholder="Tolerance Surface"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Conductivity */}
          <select className="form-select mb-3" name="conductivity" onChange={handleChange} required>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          {/* Shape */}
          <select className="form-select mb-3" name="shape" onChange={handleChange} required>
            <option value="Spherical">Spherical</option>
            <option value="Pyramidal">Pyramidal</option>
          </select>

          <button type="submit" className="btn btn-primary w-100">Get Recommendation</button>
        </form>
      </div>
    </div>
  );
};

export default InkRecommenderForm;
