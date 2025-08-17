import React from 'react';
import { useLocation } from 'react-router-dom';
import '../../../App.css';

const ClosedLoopResult = () => {
  const location = useLocation();
  const result = location.state || JSON.parse(localStorage.getItem("closedLoopGPTResult"));

  const { success, finalFluence, feedbackHistory, message } = result || {};

  return (
    <div className="fullscreen-bg d-flex justify-content-center align-items-center text-center">
      <div className="closed-loop-card text-start p-4 w-100" style={{ maxWidth: '800px' }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="text-white">CLOSED-LOOP CONTROL</h5>
          <div className="text-end text-white">
            <small>Status</small>
            <div className={`fs-5 fw-bold ${success ? 'text-success' : 'text-danger'}`}>
              {success ? 'Success ✅' : 'Failed ❌'}
            </div>
          </div>
        </div>

        {/* Final Fluence */}
        <div className="glass-section text-white mb-3">
          <h6>Final Fluence</h6>
          <p>{finalFluence ? `${finalFluence.toFixed(2)} J/cm²` : 'N/A'}</p>
          {!success && <small className="text-warning">{message}</small>}
        </div>

        {/* Feedback History Table */}
        <div className="glass-section text-white mb-3">
          <h6 className="mb-3">Feedback History</h6>
          <div className="table-responsive">
            <table className="table table-sm table-bordered text-white">
              <thead>
                <tr>
                  <th>Retry</th>
                  <th>Fluence (J/cm²)</th>
                  <th>Size (nm)</th>
                  <th>Absorbance</th>
                  <th>Time (s)</th>
                </tr>
              </thead>
              <tbody>
                {feedbackHistory && feedbackHistory.length > 0 ? (
                  feedbackHistory.map((entry, index) => (
                    <tr key={index}>
                      <td>{entry.retry}</td>
                      <td>{parseFloat(entry.fluence).toFixed(2)}</td>
                      <td>{entry.currentSize}</td>
                      <td>{entry.currentAbsorbance}</td>
                      <td>{entry.elapsedTime}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">No feedback data available</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Run Again Button */}
        <div className="text-center mt-3">
          <button className="btn btn-outline-light" onClick={() => window.location.href = '/ink/closed-loop'}>
            Run Again 🔁
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClosedLoopResult;
