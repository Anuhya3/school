const Contact = require('../models/Contact.Model');

// Create a new contact message
exports.createContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({ status:"N", message: 'All fields are required' });
    }
    const newContact = new Contact({ name, email, phone, subject, message });
    await newContact.save();
    return res.status(201).json({ status:"Y", message: 'Thank you! Contact form submitted successfully. We will contact you ASAP!' });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status:"N", error: `Internal Server Error ${error}`});
  }
};

// Get all contact messages
exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    if(!contacts || contacts.length === 0){
      return res.status(404).json({ status: "N", message: 'No contact messages found' });
    }
    return res.status(201).json({ status: "Y", message: "Success", data: contacts });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "N", message: `Internal Server Error ${error}` });
  }
};

// Delete a contact message by ID
exports.deleteContact = async (req, res) => {
  let id = req.params.id;
  try {
    const contact = await Contact.findByIdAndDelete(id);
    if (!contact) {
      return res.status(404).json({ status: "Y", message: 'No Contact Found' });
    }
    
    return res.status(200).json({ status: "Y", message: `Contact message with ID ${id} deleted successfully` });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "N", message: `Internal Server Error: ${error}` });
  }
};

// Update a contact message by ID
exports.updateContact = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedContact = await Contact.findByIdAndUpdate(id, req.body, { new: true });
    res.status(200).json({ message: `Contact message with ID ${id} updated successfully`, updatedContact });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};