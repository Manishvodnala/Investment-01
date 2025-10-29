const mongoose = require('mongoose');

const portfolioCompanySchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
    unique: true
  },
  sector: {
    type: String,
    required: true
  },
  investmentStage: {
    type: String,
    required: true,
    enum: ['Seed', 'Series A', 'Series B', 'Series C', 'Series D+', 'Growth', 'Late Stage']
  },
  status: {
    type: String,
    required: true,
    enum: ['Active', 'Exited', 'Written Off', 'Acquired', 'IPO'],
    default: 'Active'
  },
  initialInvestment: {
    amount: {
      type: Number,
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    round: String
  },
  totalInvested: {
    type: Number,
    required: true
  },
  currentValuation: {
    type: Number
  },
  ownershipPercentage: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  boardSeat: {
    type: Boolean,
    default: false
  },
  boardMember: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  keyContacts: [{
    name: String,
    title: String,
    email: String,
    phone: String
  }],
  metrics: {
    revenue: {
      current: Number,
      lastQuarter: Number,
      lastYear: Number
    },
    growthRate: Number,
    burnRate: Number,
    runway: Number,
    employees: Number,
    customers: Number
  },
  fundingRounds: [{
    round: String,
    amount: Number,
    date: Date,
    valuation: Number,
    leadInvestor: String,
    ourInvestment: Number
  }],
  performanceScore: {
    type: Number,
    min: 1,
    max: 5,
    default: 3
  },
  website: String,
  location: String,
  description: String,
  quarterlyReports: [{
    quarter: String,
    year: Number,
    reportDate: Date,
    revenue: Number,
    expenses: Number,
    cashBalance: Number,
    keyHighlights: String,
    concerns: String
  }],
  exitDetails: {
    exitDate: Date,
    exitType: String,
    exitValuation: Number,
    returnMultiple: Number,
    irr: Number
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

portfolioCompanySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('PortfolioCompany', portfolioCompanySchema);
