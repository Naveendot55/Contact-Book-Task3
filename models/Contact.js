const mongoose = require('mongoose');

/**
 * Contact schema.
 *
 * Field-level constraints (required, unique, match, min/maxlength) push
 * data-integrity rules down to the schema itself, so the database never
 * has to trust the application layer blindly.
 */
const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [80, 'Name cannot exceed 80 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      unique: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [/^[0-9+\-\s()]{7,20}$/, 'Enter a valid phone number'],
    },
    address: {
      type: String,
      trim: true,
      maxlength: [200, 'Address cannot exceed 200 characters'],
      default: '',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
      default: '',
    },
    favorite: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Supports free-text lookup across the fields people actually search by.
contactSchema.index({ name: 'text', email: 'text', phone: 'text' });

module.exports = mongoose.model('Contact', contactSchema);
