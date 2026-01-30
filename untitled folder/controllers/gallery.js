const Gallery= require('../models/Gallery.Model');

// Create a new contact message
exports.createGallery = async (req, res) => {
  try {
    const { title, imagesUrl, date } = req.body;
    if (!title || !imagesUrl || !date ) {
      return res.status(400).json({ status:"N", message: 'All fields are required' });
    }
    const newGallery = new Gallery({ title, imagesUrl, date });
    await newGallery.save();
    return res.status(201).json({ status:"Y", message: 'Gallery Created Successfully' });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status:"N", error: `Internal Server Error ${error}`});
  }
};

// Get all contact messages
exports.getGallerys = async (req, res) => {
  try {
    const gallerys = await Gallery.find();
    if(!gallerys || gallerys.length === 0){
      return res.status(404).json({ status: "N", message: 'No gallery messages found' });
    }
    return res.status(201).json({ status: "Y", message: "Success", data: gallerys });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "N", message: `Internal Server Error ${error}` });
  }
};

// Delete a contact message by ID
exports.deleteGallery = async (req, res) => {
  let id = req.params.id;
  try {
    const gallery = await Gallery.findByIdAndDelete(id);
    if (!gallery) {
      return res.status(404).json({ status: "Y", message: 'No Gallery Found' });
    }
    
    return res.status(200).json({ status: "Y", message: `Gallery message with ID ${id} deleted successfully` });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "N", message: `Internal Server Error: ${error}` });
  }
};

// Update a contact message by ID
exports.updateGallery = async (req, res) => {
  let id = req.params.id;
  try {
    const { title, imagesUrl, date } = req.body;
    if (!title || !imagesUrl || !date ) {
      return res.status(400).json({ status:"N", message: 'All fields are required' });
    }
    const gallery = await Gallery.findById(id);
    if (!gallery) {
      return res.status(404).json({ status: "Y", message: 'No Gallery Found' });
    }
    const updatedGallery = await Gallery.findByIdAndUpdate(id, { title, imagesUrl, date });
    if(updatedGallery){
      return res.status(200).json({ status: "Y", message: `Gallery with ID ${id} updated successfully` });
    } else {
      return res.status(500).json({ status: "N", message: `Failed to update Gallery with ID ${id}` });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "N", message: `Internal Server Error: ${error}` });
  }
};