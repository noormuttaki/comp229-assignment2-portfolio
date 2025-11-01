const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController.js');

// Get all contacts
router.get('/', contactController.getAllContacts);

// Get contact by ID
router.get('/:id', contactController.getContactById);

// Create new contact
router.post('/', contactController.createContact);

// Update contact
router.put('/:id', contactController.updateContact);

// Delete contact by ID
router.delete('/:id', contactController.deleteContact);

// Delete all contacts
router.delete('/', contactController.deleteAllContacts);

module.exports = router;