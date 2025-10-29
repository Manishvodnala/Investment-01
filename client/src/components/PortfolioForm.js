import React, { useState, useEffect } from 'react';
import api from '../services/api';

const PortfolioForm = ({ company, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    companyName: '',
    sector: 'SaaS',
    investmentStage: 'Seed',
    status: 'Active',
    initialInvestmentAmount: '',
    initialInvestmentDate: '',
    totalInvested: '',
    currentValuation: '',
    ownershipPercentage: '',
    boardSeat: false,
    location: '',
    website: '',
    description: '',
    performanceScore: 3
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (company) {
      setFormData({
        companyName: company.companyName || '',
        sector: company.sector || 'SaaS',
        investmentStage: company.investmentStage || 'Seed',
        status: company.status || 'Active',
        initialInvestmentAmount: company.initialInvestment?.amount || '',
        initialInvestmentDate: company.initialInvestment?.date ?
          new Date(company.initialInvestment.date).toISOString().split('T')[0] : '',
        totalInvested: company.totalInvested || '',
        currentValuation: company.currentValuation || '',
        ownershipPercentage: company.ownershipPercentage || '',
        boardSeat: company.boardSeat || false,
        location: company.location || '',
        website: company.website || '',
        description: company.description || '',
        performanceScore: company.performanceScore || 3
      });
    }
  }, [company]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = {
        ...formData,
        initialInvestment: {
          amount: parseFloat(formData.initialInvestmentAmount),
          date: formData.initialInvestmentDate
        }
      };

      if (company) {
        await api.put(`/portfolio/${company._id}`, payload);
      } else {
        await api.post('/portfolio', payload);
      }
      onSave();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving company');
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '8px',
        maxWidth: '700px',
        width: '90%',
        maxHeight: '90vh',
        overflow: 'auto'
      }}>
        <h2>{company ? 'Edit Portfolio Company' : 'Add Portfolio Company'}</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Company Name *</label>
            <input
              type="text"
              className="form-input"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Sector *</label>
              <input
                type="text"
                className="form-input"
                value={formData.sector}
                onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Investment Stage *</label>
              <select
                className="form-select"
                value={formData.investmentStage}
                onChange={(e) => setFormData({ ...formData, investmentStage: e.target.value })}
                required
              >
                <option value="Seed">Seed</option>
                <option value="Series A">Series A</option>
                <option value="Series B">Series B</option>
                <option value="Series C">Series C</option>
                <option value="Series D+">Series D+</option>
                <option value="Growth">Growth</option>
                <option value="Late Stage">Late Stage</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Status *</label>
            <select
              className="form-select"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              required
            >
              <option value="Active">Active</option>
              <option value="Exited">Exited</option>
              <option value="Written Off">Written Off</option>
              <option value="Acquired">Acquired</option>
              <option value="IPO">IPO</option>
            </select>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Initial Investment ($) *</label>
              <input
                type="number"
                className="form-input"
                value={formData.initialInvestmentAmount}
                onChange={(e) => setFormData({ ...formData, initialInvestmentAmount: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Investment Date *</label>
              <input
                type="date"
                className="form-input"
                value={formData.initialInvestmentDate}
                onChange={(e) => setFormData({ ...formData, initialInvestmentDate: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Total Invested ($) *</label>
              <input
                type="number"
                className="form-input"
                value={formData.totalInvested}
                onChange={(e) => setFormData({ ...formData, totalInvested: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Current Valuation ($)</label>
              <input
                type="number"
                className="form-input"
                value={formData.currentValuation}
                onChange={(e) => setFormData({ ...formData, currentValuation: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Ownership % *</label>
              <input
                type="number"
                className="form-input"
                value={formData.ownershipPercentage}
                onChange={(e) => setFormData({ ...formData, ownershipPercentage: e.target.value })}
                step="0.01"
                min="0"
                max="100"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Performance Score (1-5)</label>
              <input
                type="number"
                className="form-input"
                value={formData.performanceScore}
                onChange={(e) => setFormData({ ...formData, performanceScore: e.target.value })}
                min="1"
                max="5"
              />
            </div>
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                checked={formData.boardSeat}
                onChange={(e) => setFormData({ ...formData, boardSeat: e.target.checked })}
              />
              <span>Board Seat</span>
            </label>
          </div>

          <div className="form-group">
            <label className="form-label">Location</label>
            <input
              type="text"
              className="form-input"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Website</label>
            <input
              type="url"
              className="form-input"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Company'}
            </button>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PortfolioForm;
