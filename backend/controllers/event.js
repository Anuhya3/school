const Event = require('../models/Event.Model');

// Create a new contact message
exports.createEvent = async (req, res) => {
  try {
    const { title, description, shortDescription, date, location } = req.body;
    if (!title || !description || !shortDescription || !date || !location) {
      return res.status(400).json({ status:"N", message: 'All fields are required' });
    }
    const newEvent = new Event({ title, description, shortDescription, date, location });
    await newEvent.save();
    return res.status(201).json({ status:"Y", message: 'Event Created Successfully' });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status:"N", error: `Internal Server Error ${error}`});
  }
};

// Get all contact messages
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find();
    if(!events || events.length === 0){
      return res.status(404).json({ status: "N", message: 'No event messages found' });
    }
    return res.status(201).json({ status: "Y", message: "Success", data: events });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "N", message: `Internal Server Error ${error}` });
  }
};

// Delete a contact message by ID
exports.deleteEvent = async (req, res) => {
  let id = req.params.id;
  try {
    const event = await Event.findByIdAndDelete(id);
    if (!event) {
      return res.status(404).json({ status: "Y", message: 'No Event Found' });
    }
    
    return res.status(200).json({ status: "Y", message: `Event message with ID ${id} deleted successfully` });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "N", message: `Internal Server Error: ${error}` });
  }
};

// Update a contact message by ID
exports.updateEvent = async (req, res) => {
  let id = req.params.id;
  try {
    const { title, description, shortDescription, date, location } = req.body;
    if (!title || !description || !shortDescription || !date || !location) {
      return res.status(400).json({ status:"N", message: 'All fields are required' });
    }
    const event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({ status: "Y", message: 'No Event Found' });
    }
    const updatedEvent = await Event.findByIdAndUpdate(id, { title, description, shortDescription, date, location });
    if(updatedEvent){
      return res.status(200).json({ status: "Y", message: `Event with ID ${id} updated successfully` });
    } else {
      return res.status(500).json({ status: "N", message: `Failed to update Event with ID ${id}` });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "N", message: `Internal Server Error: ${error}` });
  }
};

