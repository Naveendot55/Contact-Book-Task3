const Contact = require('../models/Contact');

/**
 * Turns a Mongoose validation/duplicate-key error into a consistent,
 * human-readable API response. Shared by create and update, since both
 * write paths can fail for the same reasons.
 */
const handleWriteError = (err, res) => {
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'A contact with this email already exists',
    });
  }

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, message: messages.join(', ') });
  }

  return res.status(500).json({ success: false, message: 'Server error', error: err.message });
};

// @desc    Get all contacts, optionally filtered with ?search=
// @route   GET /api/contacts
const getContacts = async (req, res) => {
  try {
    const { search } = req.query;
    let filter = {};

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter = { $or: [{ name: regex }, { email: regex }, { phone: regex }] };
    }

    const contacts = await Contact.find(filter).sort({ favorite: -1, name: 1 });
    res.status(200).json({ success: true, count: contacts.length, data: contacts });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch contacts', error: err.message });
  }
};

// @desc    Get a single contact by id
// @route   GET /api/contacts/:id
const getContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    res.status(200).json({ success: true, data: contact });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid contact id' });
    }
    res.status(500).json({ success: false, message: 'Failed to fetch contact', error: err.message });
  }
};

// @desc    Create a new contact
// @route   POST /api/contacts
const createContact = async (req, res) => {
  try {
    const { name, email, phone, address, notes, favorite } = req.body;
    const contact = await Contact.create({ name, email, phone, address, notes, favorite });
    res.status(201).json({ success: true, data: contact });
  } catch (err) {
    handleWriteError(err, res);
  }
};

// @desc    Update an existing contact
// @route   PUT /api/contacts/:id
const updateContact = async (req, res) => {
  try {
    const { name, email, phone, address, notes, favorite } = req.body;
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, address, notes, favorite },
      { new: true, runValidators: true, context: 'query' }
    );

    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    res.status(200).json({ success: true, data: contact });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid contact id' });
    }
    handleWriteError(err, res);
  }
};

// @desc    Delete a contact
// @route   DELETE /api/contacts/:id
const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid contact id' });
    }
    res.status(500).json({ success: false, message: 'Failed to delete contact', error: err.message });
  }
};

module.exports = { getContacts, getContact, createContact, updateContact, deleteContact };
