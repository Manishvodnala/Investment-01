import React, { useState, useEffect } from 'react';
import api from '../services/api';

const DealForm = ({ deal, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    companyName: '',
    sector: 'Fintech',
    stage: 'Seed',
    status: 'Lead',
    dealSize: '',
    proposedInvestment: '',
    valuation: '',
    location: '',
    website: '',
    description: '',
    dealSource: 'Inbound'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (deal) {
      setFormData({
        companyName: deal.companyName || '',
        sector: deal.sector || 'Fintech',
        stage: deal.stage || 'Seed',
        status: deal.status || 'Lead',
        dealSize: deal.dealSize || '',
        proposedInvestment: deal.proposedInvestment || '',
        valuation: deal.valuation || '',
        location: deal.location || '',
        website: deal.website || '',
        description: deal.description || '',
        dealSource: deal.dealSource || 'Inbound'
      });
    }
  }, [deal]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (deal) {
        await api.put(`/deals/${deal._id}`, formData);
      } else {
        await api.post('/deals', formData);
      }
      onSave();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving deal');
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
        maxWidth: '600px',
        width: '90%',
        maxHeight: '90vh',
        overflow: 'auto'
      }}>
        <h2>{deal ? 'Edit Deal' : 'New Deal'}</h2>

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
              <select
                className="form-select"
                value={formData.sector}
                onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                required
              >
                <option value="Fintech">Fintech</option>
                <option value="Healthcare">Healthcare</option>
                <option value="SaaS">SaaS</option>
                <option value="E-commerce">E-commerce</option>
                <option value="AI/ML">AI/ML</option>
                <option value="Blockchain">Blockchain</option>
                <option value="Consumer">Consumer</option>
                <option value="Enterprise">Enterprise</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Stage *</label>
              <select
                className="form-select"
                value={formData.stage}
                onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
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
              <option value="Lead">Lead</option>
              <option value="Initial Review">Initial Review</option>
              <option value="Due Diligence">Due Diligence</option>
              <option value="Investment Committee">Investment Committee</option>
              <option value="Term Sheet">Term Sheet</option>
              <option value="Closed Won">Closed Won</option>
              <option value="Closed Lost">Closed Lost</option>
            </select>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Deal Size ($) *</label>
              <input
                type="number"
                className="form-input"
                value={formData.dealSize}
                onChange={(e) => setFormData({ ...formData, dealSize: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Proposed Investment ($) *</label>
              <input
                type="number"
                className="form-input"
                value={formData.proposedInvestment}
                onChange={(e) => setFormData({ ...formData, proposedInvestment: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Valuation ($)</label>
            <input
              type="number"
              className="form-input"
              value={formData.valuation}
              onChange={(e) => setFormData({ ...formData, valuation: e.target.value })}
            />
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
            <label className="form-label">Deal Source</label>
            <select
              className="form-select"
              value={formData.dealSource}
              onChange={(e) => setFormData({ ...formData, dealSource: e.target.value })}
            >
              <option value="Inbound">Inbound</option>
              <option value="Network">Network</option>
              <option value="Event">Event</option>
              <option value="Cold Outreach">Cold Outreach</option>
              <option value="Co-investor">Co-investor</option>
              <option value="Other">Other</option>
            </select>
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
              {loading ? 'Saving...' : 'Save Deal'}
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

export default DealForm;
