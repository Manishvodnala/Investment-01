const express = require('express');
const router = express.Router();
const Deal = require('../models/Deal');
const { protect, authorize } = require('../middleware/auth');

// Apply auth middleware to all routes
router.use(protect);

// @route   GET /api/deals
// @desc    Get all deals with filtering and pagination
// @access  Private
router.get('/', async (req, res) => {
  try {
    const { status, sector, stage, page = 1, limit = 10 } = req.query;

    let query = {};

    if (status) query.status = status;
    if (sector) query.sector = sector;
    if (stage) query.stage = stage;

    const deals = await Deal.find(query)
      .populate('assignedTo', 'name email')
      .sort({ updatedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Deal.countDocuments(query);

    res.json({
      success: true,
      data: deals,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count,
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/deals/:id
// @desc    Get single deal
// @access  Private
router.get('/:id', async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id)
      .populate('assignedTo', 'name email')
      .populate('notes.author', 'name');

    if (!deal) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
      });
    }

    res.json({
      success: true,
      data: deal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/deals
// @desc    Create new deal
// @access  Private (analyst+)
router.post('/', authorize('analyst', 'partner', 'admin'), async (req, res) => {
  try {
    const deal = await Deal.create({
      ...req.body,
      assignedTo: req.body.assignedTo || req.user.id
    });

    res.status(201).json({
      success: true,
      data: deal
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PUT /api/deals/:id
// @desc    Update deal
// @access  Private (analyst+)
router.put('/:id', authorize('analyst', 'partner', 'admin'), async (req, res) => {
  try {
    const deal = await Deal.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!deal) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
      });
    }

    res.json({
      success: true,
      data: deal
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/deals/:id
// @desc    Delete deal
// @access  Private (partner+)
router.delete('/:id', authorize('partner', 'admin'), async (req, res) => {
  try {
    const deal = await Deal.findByIdAndDelete(req.params.id);

    if (!deal) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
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

// @route   POST /api/deals/:id/notes
// @desc    Add note to deal
// @access  Private
router.post('/:id/notes', async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);

    if (!deal) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
      });
    }

    deal.notes.push({
      author: req.user.id,
      content: req.body.content
    });

    await deal.save();

    res.status(201).json({
      success: true,
      data: deal
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
