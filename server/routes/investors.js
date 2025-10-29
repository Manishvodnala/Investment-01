const express = require('express');
const router = express.Router();
const Investor = require('../models/Investor');
const { protect, authorize } = require('../middleware/auth');

// Apply auth middleware to all routes
router.use(protect);

// @route   GET /api/investors
// @desc    Get all investors
// @access  Private
router.get('/', async (req, res) => {
  try {
    const { status, type } = req.query;

    let query = {};

    if (status) query.status = status;
    if (type) query.type = type;

    const investors = await Investor.find(query).sort({ updatedAt: -1 });

    res.json({
      success: true,
      data: investors,
      count: investors.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/investors/:id
// @desc    Get single investor
// @access  Private
router.get('/:id', async (req, res) => {
  try {
    const investor = await Investor.findById(req.params.id);

    if (!investor) {
      return res.status(404).json({
        success: false,
        message: 'Investor not found'
      });
    }

    res.json({
      success: true,
      data: investor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/investors
// @desc    Create new investor
// @access  Private (partner+)
router.post('/', authorize('partner', 'admin'), async (req, res) => {
  try {
    const investor = await Investor.create(req.body);

    res.status(201).json({
      success: true,
      data: investor
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PUT /api/investors/:id
// @desc    Update investor
// @access  Private (partner+)
router.put('/:id', authorize('partner', 'admin'), async (req, res) => {
  try {
    const investor = await Investor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!investor) {
      return res.status(404).json({
        success: false,
        message: 'Investor not found'
      });
    }

    res.json({
      success: true,
      data: investor
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/investors/:id/capital-call
// @desc    Add capital call
// @access  Private (partner+)
router.post('/:id/capital-call', authorize('partner', 'admin'), async (req, res) => {
  try {
    const investor = await Investor.findById(req.params.id);

    if (!investor) {
      return res.status(404).json({
        success: false,
        message: 'Investor not found'
      });
    }

    investor.capitalCalls.push(req.body);
    if (req.body.status === 'Paid') {
      investor.totalCalled += req.body.amount;
    }

    await investor.save();

    res.status(201).json({
      success: true,
      data: investor
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/investors/:id/distribution
// @desc    Add distribution
// @access  Private (partner+)
router.post('/:id/distribution', authorize('partner', 'admin'), async (req, res) => {
  try {
    const investor = await Investor.findById(req.params.id);

    if (!investor) {
      return res.status(404).json({
        success: false,
        message: 'Investor not found'
      });
    }

    investor.distributions.push(req.body);
    investor.totalDistributed += req.body.amount;

    await investor.save();

    res.status(201).json({
      success: true,
      data: investor
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/investors/:id
// @desc    Delete investor
// @access  Private (admin only)
router.delete('/:id', authorize('admin'), async (req, res) => {
  try {
    const investor = await Investor.findByIdAndDelete(req.params.id);

    if (!investor) {
      return res.status(404).json({
        success: false,
        message: 'Investor not found'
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
