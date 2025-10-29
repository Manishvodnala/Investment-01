const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true
  },
  sector: {
    type: String,
    required: true,
    enum: ['Fintech', 'Healthcare', 'SaaS', 'E-commerce', 'AI/ML', 'Blockchain', 'Consumer', 'Enterprise', 'Other']
  },
  stage: {
    type: String,
    required: true,
    enum: ['Seed', 'Series A', 'Series B', 'Series C', 'Series D+', 'Growth', 'Late Stage']
  },
  status: {
    type: String,
    required: true,
    enum: ['Lead', 'Initial Review', 'Due Diligence', 'Investment Committee', 'Term Sheet', 'Closed Won', 'Closed Lost', 'On Hold'],
    default: 'Lead'
  },
  dealSize: {
    type: Number,
    required: true
  },
  proposedInvestment: {
    type: Number,
    required: true
  },
  valuation: {
    type: Number
  },
  foundedDate: {
    type: Date
  },
  location: {
    type: String
  },
  website: {
    type: String
  },
  founders: [{
    name: String,
    title: String,
    linkedin: String
  }],
  description: {
    type: String
  },
  keyMetrics: {
    revenue: Number,
    growthRate: Number,
    customers: Number,
    teamSize: Number
  },
  dealSource: {
    type: String,
    enum: ['Inbound', 'Network', 'Event', 'Cold Outreach', 'Co-investor', 'Other']
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  notes: [{
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    content: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  nextSteps: {
    type: String
  },
  probability: {
    type: Number,
    min: 0,
    max: 100,
    default: 25
  },
  expectedCloseDate: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

dealSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Deal', dealSchema);
