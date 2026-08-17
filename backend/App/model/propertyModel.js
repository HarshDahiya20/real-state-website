const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  priceLabel: {
    type: String,
    default: 'cr' // cr, L, etc.
  },
  area: {
    type: Number,
    required: true
  },
  areaUnit: {
    type: String,
    default: 'Sq yards' // Sq yards, Sq feet, Bigha, etc.
  },
  type: {
    type: String,
    required: true,
    enum: ['residential', 'commercial', 'industrial', 'agricultural']
  },
  subType: {
    type: String, // e.g. Villa, Plot, Land, Shop, Office
    required: true
  },
  listingType: {
    type: String,
    required: true,
    enum: ['sale', 'rent']
  },
  location: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  images: {
    type: [String],
    default: []
  },
  amenities: {
    type: [String],
    default: []
  },
  featured: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const Property = mongoose.model('Property', propertySchema);
module.exports = { Property };
