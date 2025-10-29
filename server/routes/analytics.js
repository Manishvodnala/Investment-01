const express = require('express');
const router = express.Router();
const Deal = require('../models/Deal');
const PortfolioCompany = require('../models/PortfolioCompany');
const Investor = require('../models/Investor');
const { protect } = require('../middleware/auth');

// Apply auth middleware to all routes
router.use(protect);

// @route   GET /api/analytics/dashboard
// @desc    Get dashboard analytics
// @access  Private
router.get('/dashboard', async (req, res) => {
  try {
    // Deal pipeline metrics
    const totalDeals = await Deal.countDocuments();
    const dealsByStatus = await Deal.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const pipelineValue = await Deal.aggregate([
      { $group: { _id: null, total: { $sum: '$proposedInvestment' } } }
    ]);

    // Portfolio metrics
    const activePortfolio = await PortfolioCompany.countDocuments({ status: 'Active' });
    const totalInvested = await PortfolioCompany.aggregate([
      { $match: { status: 'Active' } },
      { $group: { _id: null, total: { $sum: '$totalInvested' } } }
    ]);

    const currentValuation = await PortfolioCompany.aggregate([
      { $match: { status: 'Active' } },
      { $group: { _id: null, total: { $sum: '$currentValuation' } } }
    ]);

    const portfolioBySector = await PortfolioCompany.aggregate([
      { $match: { status: 'Active' } },
      { $group: { _id: '$sector', count: { $sum: 1 }, invested: { $sum: '$totalInvested' } } }
    ]);

    // Investor metrics
    const totalInvestors = await Investor.countDocuments({ status: 'Active LP' });
    const totalCommitments = await Investor.aggregate([
      { $match: { status: { $in: ['Active LP', 'Committed'] } } },
      { $group: { _id: null, total: { $sum: '$totalCommitted' } } }
    ]);

    const totalCalled = await Investor.aggregate([
      { $match: { status: { $in: ['Active LP', 'Committed'] } } },
      { $group: { _id: null, total: { $sum: '$totalCalled' } } }
    ]);

    res.json({
      success: true,
      data: {
        deals: {
          total: totalDeals,
          byStatus: dealsByStatus,
          pipelineValue: pipelineValue[0]?.total || 0
        },
        portfolio: {
          activeCompanies: activePortfolio,
          totalInvested: totalInvested[0]?.total || 0,
          currentValuation: currentValuation[0]?.total || 0,
          unrealizedGain: (currentValuation[0]?.total || 0) - (totalInvested[0]?.total || 0),
          bySector: portfolioBySector
        },
        investors: {
          total: totalInvestors,
          totalCommitments: totalCommitments[0]?.total || 0,
          totalCalled: totalCalled[0]?.total || 0,
          remainingCapital: (totalCommitments[0]?.total || 0) - (totalCalled[0]?.total || 0)
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/analytics/portfolio-performance
// @desc    Get portfolio performance metrics
// @access  Private
router.get('/portfolio-performance', async (req, res) => {
  try {
    const companies = await PortfolioCompany.find({ status: 'Active' });

    const performance = companies.map(company => {
      const currentValue = company.currentValuation || 0;
      const invested = company.totalInvested || 0;
      const multiple = invested > 0 ? (currentValue / invested).toFixed(2) : 0;

      return {
        companyName: company.companyName,
        invested: invested,
        currentValue: currentValue,
        multiple: parseFloat(multiple),
        performanceScore: company.performanceScore,
        ownershipPercentage: company.ownershipPercentage
      };
    });

    // Calculate portfolio-wide metrics
    const totalInvested = performance.reduce((sum, p) => sum + p.invested, 0);
    const totalCurrentValue = performance.reduce((sum, p) => sum + p.currentValue, 0);
    const portfolioMultiple = totalInvested > 0 ? (totalCurrentValue / totalInvested).toFixed(2) : 0;

    res.json({
      success: true,
      data: {
        companies: performance,
        portfolio: {
          totalInvested,
          totalCurrentValue,
          unrealizedGain: totalCurrentValue - totalInvested,
          portfolioMultiple: parseFloat(portfolioMultiple)
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/analytics/deal-funnel
// @desc    Get deal funnel metrics
// @access  Private
router.get('/deal-funnel', async (req, res) => {
  try {
    const statusOrder = [
      'Lead',
      'Initial Review',
      'Due Diligence',
      'Investment Committee',
      'Term Sheet',
      'Closed Won',
      'Closed Lost'
    ];

    const dealsByStatus = await Deal.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalValue: { $sum: '$proposedInvestment' }
        }
      }
    ]);

    // Create ordered funnel
    const funnel = statusOrder.map(status => {
      const statusData = dealsByStatus.find(d => d._id === status) || { count: 0, totalValue: 0 };
      return {
        status,
        count: statusData.count,
        totalValue: statusData.totalValue
      };
    });

    res.json({
      success: true,
      data: funnel
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
