const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    trim: true
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/400x300?text=Product+Image'
  },
  category: {
    type: String,
    required: true,
    enum: ['Electronics', 'Computing', 'Gaming', 'Fashion', 'Home & Kitchen', 'Smart Home'],
    default: 'Electronics'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Item', itemSchema);