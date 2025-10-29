import React, { useState, useEffect } from 'react';
import api from '../services/api';
import InvestorForm from '../components/InvestorForm';

const Investors = () => {
  const [investors, setInvestors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedInvestor, setSelectedInvestor] = useState(null);

  useEffect(() => {
    fetchInvestors();
  }, []);

  const fetchInvestors = async () => {
    try {
      const response = await api.get('/investors');
      setInvestors(response.data.data);
    } catch (error) {
      console.error('Error fetching investors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this investor?')) {
      try {
        await api.delete(`/investors/${id}`);
        fetchInvestors();
      } catch (error) {
        alert('Error deleting investor: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      'Active LP': 'badge-success',
      'Prospect': 'badge-warning',
      'Former LP': 'badge-info',
      'Committed': 'badge-success'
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

  // Calculate totals
  const totalCommitted = investors.reduce((sum, i) => sum + (i.totalCommitted || 0), 0);
  const totalCalled = investors.reduce((sum, i) => sum + (i.totalCalled || 0), 0);
  const totalDistributed = investors.reduce((sum, i) => sum + (i.totalDistributed || 0), 0);

  return (
    <div className="container">
      <div className="card-header">
        <h1>Investors (Limited Partners)</h1>
        <button onClick={() => setShowForm(true)} className="btn btn-primary">
          + Add Investor
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-4">
        <div className="stat-card">
          <div className="stat-label">Total Investors</div>
          <div className="stat-value">{investors.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Committed</div>
          <div className="stat-value">{formatCurrency(totalCommitted)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Capital Called</div>
          <div className="stat-value">{formatCurrency(totalCalled)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Distributions Made</div>
          <div className="stat-value">{formatCurrency(totalDistributed)}</div>
        </div>
      </div>

      {/* Investors Table */}
      <div className="card">
        {investors.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#6B7280', padding: '2rem' }}>
            No investors yet. Add your first LP to get started.
          </p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Status</th>
                <th>Committed</th>
                <th>Called</th>
                <th>Distributed</th>
                <th>Contact</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {investors.map((investor) => (
                <tr key={investor._id}>
                  <td><strong>{investor.name}</strong></td>
                  <td>{investor.type}</td>
                  <td>{getStatusBadge(investor.status)}</td>
                  <td>{formatCurrency(investor.totalCommitted)}</td>
                  <td>{formatCurrency(investor.totalCalled)}</td>
                  <td>{formatCurrency(investor.totalDistributed)}</td>
                  <td>
                    {investor.contact?.primaryName && (
                      <div style={{ fontSize: '0.875rem' }}>
                        {investor.contact.primaryName}
                        {investor.contact.email && (
                          <div style={{ color: '#6B7280' }}>{investor.contact.email}</div>
                        )}
                      </div>
                    )}
                  </td>
                  <td>
                    <button
                      onClick={() => {
                        setSelectedInvestor(investor);
                        setShowForm(true);
                      }}
                      className="btn btn-primary"
                      style={{ marginRight: '0.5rem', padding: '0.25rem 0.75rem' }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(investor._id)}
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

      {/* Investor Form Modal */}
      {showForm && (
        <InvestorForm
          investor={selectedInvestor}
          onClose={() => {
            setShowForm(false);
            setSelectedInvestor(null);
          }}
          onSave={() => {
            fetchInvestors();
            setShowForm(false);
            setSelectedInvestor(null);
          }}
        />
      )}
    </div>
  );
};

export default Investors;
