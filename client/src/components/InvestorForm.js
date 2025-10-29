import React, { useState, useEffect } from 'react';
import api from '../services/api';

const InvestorForm = ({ investor, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'Individual',
    status: 'Prospect',
    totalCommitted: '',
    totalCalled: '',
    totalDistributed: '',
    primaryName: '',
    email: '',
    phone: '',
    city: '',
    country: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (investor) {
      setFormData({
        name: investor.name || '',
        type: investor.type || 'Individual',
        status: investor.status || 'Prospect',
        totalCommitted: investor.totalCommitted || '',
        totalCalled: investor.totalCalled || '',
        totalDistributed: investor.totalDistributed || '',
        primaryName: investor.contact?.primaryName || '',
        email: investor.contact?.email || '',
        phone: investor.contact?.phone || '',
        city: investor.contact?.address?.city || '',
        country: investor.contact?.address?.country || ''
      });
    }
  }, [investor]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = {
        name: formData.name,
        type: formData.type,
        status: formData.status,
        totalCommitted: parseFloat(formData.totalCommitted) || 0,
        totalCalled: parseFloat(formData.totalCalled) || 0,
        totalDistributed: parseFloat(formData.totalDistributed) || 0,
        contact: {
          primaryName: formData.primaryName,
          email: formData.email,
          phone: formData.phone,
          address: {
            city: formData.city,
            country: formData.country
          }
        }
      };

      if (investor) {
        await api.put(`/investors/${investor._id}`, payload);
      } else {
        await api.post('/investors', payload);
      }
      onSave();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving investor');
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
        <h2>{investor ? 'Edit Investor' : 'Add Investor'}</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Investor Name *</label>
            <input
              type="text"
              className="form-input"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Type *</label>
              <select
                className="form-select"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                required
              >
                <option value="Individual">Individual</option>
                <option value="Institution">Institution</option>
                <option value="Family Office">Family Office</option>
                <option value="Corporate">Corporate</option>
                <option value="Government">Government</option>
                <option value="Foundation">Foundation</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Status *</label>
              <select
                className="form-select"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                required
              >
                <option value="Active LP">Active LP</option>
                <option value="Prospect">Prospect</option>
                <option value="Former LP">Former LP</option>
                <option value="Committed">Committed</option>
              </select>
            </div>
          </div>

          <div className="grid grid-3">
            <div className="form-group">
              <label className="form-label">Total Committed ($)</label>
              <input
                type="number"
                className="form-input"
                value={formData.totalCommitted}
                onChange={(e) => setFormData({ ...formData, totalCommitted: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Capital Called ($)</label>
              <input
                type="number"
                className="form-input"
                value={formData.totalCalled}
                onChange={(e) => setFormData({ ...formData, totalCalled: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Distributed ($)</label>
              <input
                type="number"
                className="form-input"
                value={formData.totalDistributed}
                onChange={(e) => setFormData({ ...formData, totalDistributed: e.target.value })}
              />
            </div>
          </div>

          <h3 style={{ marginTop: '1.5rem', marginBottom: '1rem', fontSize: '1.1rem' }}>
            Contact Information
          </h3>

          <div className="form-group">
            <label className="form-label">Primary Contact Name</label>
            <input
              type="text"
              className="form-input"
              value={formData.primaryName}
              onChange={(e) => setFormData({ ...formData, primaryName: e.target.value })}
            />
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-input"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone</label>
              <input
                type="tel"
                className="form-input"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">City</label>
              <input
                type="text"
                className="form-input"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Country</label>
              <input
                type="text"
                className="form-input"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Investor'}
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

export default InvestorForm;
