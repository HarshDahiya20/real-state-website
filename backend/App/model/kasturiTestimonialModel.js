const mongoose = require('mongoose');

const kasturiTestimonialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  designation: {
    type: String,
    default: 'Happy Client'
  },
  image: {
    type: String,
    default: ''
  },
  review: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 5
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const KasturiTestimonial = mongoose.model('KasturiTestimonial', kasturiTestimonialSchema);
module.exports = { KasturiTestimonial };
