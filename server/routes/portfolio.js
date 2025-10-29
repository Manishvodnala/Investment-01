const express = require('express');
const router = express.Router();
const PortfolioCompany = require('../models/PortfolioCompany');
const { protect, authorize } = require('../middleware/auth');

// Apply auth middleware to all routes
router.use(protect);

// @route   GET /api/portfolio
// @desc    Get all portfolio companies
// @access  Private
router.get('/', async (req, res) => {
  try {
    const { status, sector, stage } = req.query;

    let query = {};

    if (status) query.status = status;
    if (sector) query.sector = sector;
    if (stage) query.investmentStage = stage;

    const companies = await PortfolioCompany.find(query)
      .populate('boardMember', 'name email')
      .sort({ updatedAt: -1 });

    res.json({
      success: true,
      data: companies,
      count: companies.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/portfolio/:id
// @desc    Get single portfolio company
// @access  Private
router.get('/:id', async (req, res) => {
  try {
    const company = await PortfolioCompany.findById(req.params.id)
      .populate('boardMember', 'name email');

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio company not found'
      });
    }

    res.json({
      success: true,
      data: company
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/portfolio
// @desc    Create new portfolio company
// @access  Private (partner+)
router.post('/', authorize('partner', 'admin'), async (req, res) => {
  try {
    const company = await PortfolioCompany.create(req.body);

    res.status(201).json({
      success: true,
      data: company
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PUT /api/portfolio/:id
// @desc    Update portfolio company
// @access  Private (analyst+)
router.put('/:id', authorize('analyst', 'partner', 'admin'), async (req, res) => {
  try {
    const company = await PortfolioCompany.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio company not found'
      });
    }

    res.json({
      success: true,
      data: company
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/portfolio/:id/quarterly-report
// @desc    Add quarterly report
// @access  Private (analyst+)
router.post('/:id/quarterly-report', authorize('analyst', 'partner', 'admin'), async (req, res) => {
  try {
    const company = await PortfolioCompany.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio company not found'
      });
    }

    company.quarterlyReports.push(req.body);
    await company.save();

    res.status(201).json({
      success: true,
      data: company
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/portfolio/:id
// @desc    Delete portfolio company
// @access  Private (admin only)
router.delete('/:id', authorize('admin'), async (req, res) => {
  try {
    const company = await PortfolioCompany.findByIdAndDelete(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio company not found'
      });
    }

    res.json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
