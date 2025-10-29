import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/analytics/dashboard');
      setAnalytics(response.data.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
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
      <h1 style={{ marginBottom: '2rem' }}>Dashboard</h1>

      {/* Deal Pipeline Stats */}
      <div className="card">
        <h2 className="card-title">Deal Pipeline</h2>
        <div className="grid grid-4">
          <div className="stat-card">
            <div className="stat-label">Total Deals</div>
            <div className="stat-value">{analytics?.deals?.total || 0}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Pipeline Value</div>
            <div className="stat-value">{formatCurrency(analytics?.deals?.pipelineValue)}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Active Deals</div>
            <div className="stat-value">
              {analytics?.deals?.byStatus?.filter(s =>
                !['Closed Won', 'Closed Lost'].includes(s._id)
              ).reduce((sum, s) => sum + s.count, 0) || 0}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Closed Won</div>
            <div className="stat-value" style={{ color: '#10B981' }}>
              {analytics?.deals?.byStatus?.find(s => s._id === 'Closed Won')?.count || 0}
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio Stats */}
      <div className="card">
        <h2 className="card-title">Portfolio Overview</h2>
        <div className="grid grid-4">
          <div className="stat-card">
            <div className="stat-label">Active Companies</div>
            <div className="stat-value">{analytics?.portfolio?.activeCompanies || 0}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Invested</div>
            <div className="stat-value">{formatCurrency(analytics?.portfolio?.totalInvested)}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Current Valuation</div>
            <div className="stat-value">{formatCurrency(analytics?.portfolio?.currentValuation)}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Unrealized Gain</div>
            <div className="stat-value" style={{
              color: analytics?.portfolio?.unrealizedGain >= 0 ? '#10B981' : '#EF4444'
            }}>
              {formatCurrency(analytics?.portfolio?.unrealizedGain)}
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio by Sector */}
      {analytics?.portfolio?.bySector?.length > 0 && (
        <div className="card">
          <h2 className="card-title">Portfolio by Sector</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Sector</th>
                <th>Companies</th>
                <th>Total Invested</th>
              </tr>
            </thead>
            <tbody>
              {analytics.portfolio.bySector.map((sector) => (
                <tr key={sector._id}>
                  <td>{sector._id}</td>
                  <td>{sector.count}</td>
                  <td>{formatCurrency(sector.invested)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Investor Stats */}
      <div className="card">
        <h2 className="card-title">Investor Relations</h2>
        <div className="grid grid-4">
          <div className="stat-card">
            <div className="stat-label">Active LPs</div>
            <div className="stat-value">{analytics?.investors?.total || 0}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Commitments</div>
            <div className="stat-value">{formatCurrency(analytics?.investors?.totalCommitments)}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Capital Called</div>
            <div className="stat-value">{formatCurrency(analytics?.investors?.totalCalled)}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Remaining Capital</div>
            <div className="stat-value">{formatCurrency(analytics?.investors?.remainingCapital)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
