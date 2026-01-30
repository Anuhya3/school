const Notice= require('../models/Notice.Model');

// Create a new contact message
exports.createNotice = async (req, res) => {
  try {
    const { title, description, date, category} = req.body;
    if (!title || !description || !date || !category) {
      return res.status(400).json({ status:"N", message: 'All fields are required' });
    }
    const newNotice = new Notice({ title, description, date, category  });
    await newNotice.save();
    return res.status(201).json({ status:"Y", message: 'Notice Created Successfully' });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status:"N", error: `Internal Server Error ${error}`});
  }
};

// Get all contact messages
exports.getNotices = async (req, res) => {
  try {
    const notices = await Notice.find();
    if(!notices || notices.length === 0){
      return res.status(404).json({ status: "N", message: 'No notice messages found' });
    }
    return res.status(201).json({ status: "Y", message: "Success", data: notices });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "N", message: `Internal Server Error ${error}` });
  }
};

// Delete a contact message by ID
exports.deleteNotice = async (req, res) => {
  let id = req.params.id;
  try {
    const notice = await Notice.findByIdAndDelete(id);
    if (!notice) {
      return res.status(404).json({ status: "Y", message: 'No Notice Found' });
    }
    
    return res.status(200).json({ status: "Y", message: `Notice message with ID ${id} deleted successfully` });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "N", message: `Internal Server Error: ${error}` });
  }
};

// Update a contact message by ID
exports.updateNotice = async (req, res) => {
  let id = req.params.id;
  try {
    const { title, description, date, category } = req.body;
    if (!title || !description || !date || !category) {
      return res.status(400).json({ status:"N", message: 'All fields are required' });
    }
    const notice = await Notice.findById(id);
    if (!notice) {
      return res.status(404).json({ status: "Y", message: 'No Notice Found' });
    }
    const updatedNotice = await Notice.findByIdAndUpdate(id, { title, description, date, category });
    if(updatedNotice){
      return res.status(200).json({ status: "Y", message: `Notice with ID ${id} updated successfully` });
    } else {
      return res.status(500).json({ status: "N", message: `Failed to update Notice with ID ${id}` });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "N", message: `Internal Server Error: ${error}` });
  }
};