const Teacher= require('../models/Teacher.Model');

// Create a new contact message
exports.createTeacher = async (req, res) => {
  try {
    const { name, subject, designation, bio, image} = req.body;
    if (!name || !subject || !designation || !bio || !image) {
      return res.status(400).json({ status:"N", message: 'All fields are required' });
    }
    const newTeacher = new Teacher({ name, subject, designation, bio, image});
    await newTeacher.save();
    return res.status(201).json({ status:"Y", message: 'Teacher Created Successfully' });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status:"N", error: `Internal Server Error ${error}`});
  }
};

// Get all contact messages
exports.getTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find();
    if(!teachers || teachers.length === 0){
      return res.status(404).json({ status: "N", message: 'No teacher messages found' });
    }
    return res.status(201).json({ status: "Y", message: "Success", data: teachers });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "N", message: `Internal Server Error ${error}` });
  }
};

// Delete a contact message by ID
exports.deleteTeacher = async (req, res) => {
  let id = req.params.id;
  try {
    const teacher = await Teacher.findByIdAndDelete(id);
    if (!teacher) {
      return res.status(404).json({ status: "Y", message: 'No Teacher Found' });
    }
    
    return res.status(200).json({ status: "Y", message: `Teacher message with ID ${id} deleted successfully` });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "N", message: `Internal Server Error: ${error}` });
  }
};

// Update a contact message by ID
exports.updateTeacher = async (req, res) => {
  let id = req.params.id;
  try {
    const { name, subject, designation, bio, image } = req.body;
    if (!name || !subject || !designation || !bio || !image) {
      return res.status(400).json({ status:"N", message: 'All fields are required' });
    }
    const teacher = await Teacher.findById(id);
    if (!teacher) {
      return res.status(404).json({ status: "Y", message: 'No Teacher Found' });
    }
    const updatedTeacher = await Teacher.findByIdAndUpdate(id, { name, subject, designation, bio, image });
    if(updatedTeacher){
      return res.status(200).json({ status: "Y", message: `Teacher with ID ${id} updated successfully` });
    } else {
      return res.status(500).json({ status: "N", message: `Failed to update Teacher with ID ${id}` });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: "N", message: `Internal Server Error: ${error}` });
  }
};