import React, { useState, useEffect } from 'react';
import api from '../services/api';
import DealForm from '../components/DealForm';

const Deals = () => {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [filter, setFilter] = useState({ status: '', sector: '' });

  useEffect(() => {
    fetchDeals();
  }, [filter]);

  const fetchDeals = async () => {
    try {
      const params = new URLSearchParams();
      if (filter.status) params.append('status', filter.status);
      if (filter.sector) params.append('sector', filter.sector);

      const response = await api.get(`/deals?${params.toString()}`);
      setDeals(response.data.data);
    } catch (error) {
      console.error('Error fetching deals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this deal?')) {
      try {
        await api.delete(`/deals/${id}`);
        fetchDeals();
      } catch (error) {
        alert('Error deleting deal: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      'Lead': 'badge-info',
      'Initial Review': 'badge-info',
      'Due Diligence': 'badge-warning',
      'Investment Committee': 'badge-warning',
      'Term Sheet': 'badge-warning',
      'Closed Won': 'badge-success',
      'Closed Lost': 'badge-danger'
    };

    return <span className={`badge ${statusClasses[status] || 'badge-info'}`}>{status}</span>;
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(value || 0);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card-header">
        <h1>Deal Pipeline</h1>
        <button onClick={() => setShowForm(true)} className="btn btn-primary">
          + New Deal
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-2">
          <div className="form-group">
            <label className="form-label">Filter by Status</label>
            <select
              className="form-select"
              value={filter.status}
              onChange={(e) => setFilter({ ...filter, status: e.target.value })}
            >
              <option value="">All Statuses</option>
              <option value="Lead">Lead</option>
              <option value="Initial Review">Initial Review</option>
              <option value="Due Diligence">Due Diligence</option>
              <option value="Investment Committee">Investment Committee</option>
              <option value="Term Sheet">Term Sheet</option>
              <option value="Closed Won">Closed Won</option>
              <option value="Closed Lost">Closed Lost</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Filter by Sector</label>
            <select
              className="form-select"
              value={filter.sector}
              onChange={(e) => setFilter({ ...filter, sector: e.target.value })}
            >
              <option value="">All Sectors</option>
              <option value="Fintech">Fintech</option>
              <option value="Healthcare">Healthcare</option>
              <option value="SaaS">SaaS</option>
              <option value="E-commerce">E-commerce</option>
              <option value="AI/ML">AI/ML</option>
              <option value="Blockchain">Blockchain</option>
            </select>
          </div>
        </div>
      </div>

      {/* Deals Table */}
      <div className="card">
        {deals.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#6B7280', padding: '2rem' }}>
            No deals found. Create your first deal to get started.
          </p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Sector</th>
                <th>Stage</th>
                <th>Status</th>
                <th>Investment</th>
                <th>Valuation</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {deals.map((deal) => (
                <tr key={deal._id}>
                  <td><strong>{deal.companyName}</strong></td>
                  <td>{deal.sector}</td>
                  <td>{deal.stage}</td>
                  <td>{getStatusBadge(deal.status)}</td>
                  <td>{formatCurrency(deal.proposedInvestment)}</td>
                  <td>{deal.valuation ? formatCurrency(deal.valuation) : 'N/A'}</td>
                  <td>
                    <button
                      onClick={() => {
                        setSelectedDeal(deal);
                        setShowForm(true);
                      }}
                      className="btn btn-primary"
                      style={{ marginRight: '0.5rem', padding: '0.25rem 0.75rem' }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(deal._id)}
                      className="btn btn-danger"
                      style={{ padding: '0.25rem 0.75rem' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Deal Form Modal */}
      {showForm && (
        <DealForm
          deal={selectedDeal}
          onClose={() => {
            setShowForm(false);
            setSelectedDeal(null);
          }}
          onSave={() => {
            fetchDeals();
            setShowForm(false);
            setSelectedDeal(null);
          }}
        />
      )}
    </div>
  );
};

export default Deals;
