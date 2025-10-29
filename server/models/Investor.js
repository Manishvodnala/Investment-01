const mongoose = require('mongoose');

const investorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Investor name is required'],
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['Individual', 'Institution', 'Family Office', 'Corporate', 'Government', 'Foundation']
  },
  status: {
    type: String,
    required: true,
    enum: ['Active LP', 'Prospect', 'Former LP', 'Committed'],
    default: 'Prospect'
  },
  commitment: {
    fund: String,
    amount: Number,
    date: Date
  },
  totalCommitted: {
    type: Number,
    default: 0
  },
  totalCalled: {
    type: Number,
    default: 0
  },
  totalDistributed: {
    type: Number,
    default: 0
  },
  contact: {
    primaryName: String,
    email: String,
    phone: String,
    address: {
      street: String,
      city: String,
      state: String,
      country: String,
      zipCode: String
    }
  },
  investmentPreferences: {
    sectors: [String],
    stages: [String],
    geography: [String],
    ticketSize: {
      min: Number,
      max: Number
    }
  },
  documents: [{
    name: String,
    type: String,
    uploadDate: Date,
    url: String
  }],
  capitalCalls: [{
    date: Date,
    amount: Number,
    purpose: String,
    status: {
      type: String,
      enum: ['Pending', 'Paid', 'Overdue']
    }
  }],
  distributions: [{
    date: Date,
    amount: Number,
    source: String,
    type: String
  }],
  relationship: {
    score: {
      type: Number,
      min: 1,
      max: 5,
      default: 3
    },
    lastContact: Date,
    notes: String
  },
  onboardingDate: Date,
  kycCompleted: {
    type: Boolean,
    default: false
  },
  accreditationStatus: {
    type: String,
    enum: ['Verified', 'Pending', 'Expired', 'Not Required']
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

investorSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Investor', investorSchema);
