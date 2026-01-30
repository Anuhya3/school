const express = require('express');
const router = express.Router();
const {createContact, getContacts, deleteContact} = require('../controllers/contact');
const authenticateJWT = require('../middleware/auth.middleware');

router.post('/', createContact);

router.get('/', authenticateJWT, getContacts);

router.delete('/:id', authenticateJWT, deleteContact);

router.put('/:id', (req, res) => {
  // Handle updating a contact message by ID
  res.status(200).json({ message: `Contact message with ID ${req.params.id} updated successfully` });
});

module.exports = router;