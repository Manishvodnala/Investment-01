import React, { useState, useEffect } from 'react';
import api from '../services/api';
import PortfolioForm from '../components/PortfolioForm';

const Portfolio = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const response = await api.get('/portfolio');
      setCompanies(response.data.data);
    } catch (error) {
      console.error('Error fetching portfolio:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this portfolio company?')) {
      try {
        await api.delete(`/portfolio/${id}`);
        fetchCompanies();
      } catch (error) {
        alert('Error deleting company: ' + (error.response?.data?.message || error.message));
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      'Active': 'badge-success',
      'Exited': 'badge-info',
      'Written Off': 'badge-danger',
      'Acquired': 'badge-success',
      'IPO': 'badge-success'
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

  const calculateMultiple = (current, invested) => {
    if (!invested || invested === 0) return 'N/A';
    return (current / invested).toFixed(2) + 'x';
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  // Calculate totals
  const totalInvested = companies.reduce((sum, c) => sum + (c.totalInvested || 0), 0);
  const totalValuation = companies.reduce((sum, c) => sum + (c.currentValuation || 0), 0);
  const unrealizedGain = totalValuation - totalInvested;

  return (
    <div className="container">
      <div className="card-header">
        <h1>Portfolio Companies</h1>
        <button onClick={() => setShowForm(true)} className="btn btn-primary">
          + Add Company
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-4">
        <div className="stat-card">
          <div className="stat-label">Total Companies</div>
          <div className="stat-value">{companies.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Invested</div>
          <div className="stat-value">{formatCurrency(totalInvested)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Current Valuation</div>
          <div className="stat-value">{formatCurrency(totalValuation)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Unrealized Gain</div>
          <div className="stat-value" style={{
            color: unrealizedGain >= 0 ? '#10B981' : '#EF4444'
          }}>
            {formatCurrency(unrealizedGain)}
          </div>
        </div>
      </div>

      {/* Companies Table */}
      <div className="card">
        {companies.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#6B7280', padding: '2rem' }}>
            No portfolio companies yet. Add your first investment to get started.
          </p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Sector</th>
                <th>Stage</th>
                <th>Status</th>
                <th>Invested</th>
                <th>Valuation</th>
                <th>Multiple</th>
                <th>Ownership</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {companies.map((company) => (
                <tr key={company._id}>
                  <td><strong>{company.companyName}</strong></td>
                  <td>{company.sector}</td>
                  <td>{company.investmentStage}</td>
                  <td>{getStatusBadge(company.status)}</td>
                  <td>{formatCurrency(company.totalInvested)}</td>
                  <td>{company.currentValuation ? formatCurrency(company.currentValuation) : 'N/A'}</td>
                  <td>{calculateMultiple(company.currentValuation, company.totalInvested)}</td>
                  <td>{company.ownershipPercentage}%</td>
                  <td>
                    <button
                      onClick={() => {
                        setSelectedCompany(company);
                        setShowForm(true);
                      }}
                      className="btn btn-primary"
                      style={{ marginRight: '0.5rem', padding: '0.25rem 0.75rem' }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(company._id)}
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

      {/* Portfolio Form Modal */}
      {showForm && (
        <PortfolioForm
          company={selectedCompany}
          onClose={() => {
            setShowForm(false);
            setSelectedCompany(null);
          }}
          onSave={() => {
            fetchCompanies();
            setShowForm(false);
            setSelectedCompany(null);
          }}
        />
      )}
    </div>
  );
};

export default Portfolio;
