const Qualification = require('../models/Qualification');

// Get all qualifications
exports.getAllQualifications = async (req, res) => {
  try {
    const qualifications = await Qualification.find();
    res.json(qualifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get qualification by ID
exports.getQualificationById = async (req, res) => {
  try {
    const qualification = await Qualification.findById(req.params.id);
    if (!qualification) {
      return res.status(404).json({ message: 'Qualification not found' });
    }
    res.json(qualification);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new qualification
exports.createQualification = async (req, res) => {
  try {
    const qualification = new Qualification(req.body);
    const newQualification = await qualification.save();
    res.status(201).json(newQualification);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update qualification
exports.updateQualification = async (req, res) => {
  try {
    const qualification = await Qualification.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    if (!qualification) {
      return res.status(404).json({ message: 'Qualification not found' });
    }
    res.json(qualification);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
  
};

// Delete qualification
exports.deleteQualification = async (req, res) => {
  try {
    const qualification = await Qualification.findByIdAndDelete(req.params.id);
    if (!qualification) {
      return res.status(404).json({ message: 'Qualification not found' });
    }
    res.json({ message: 'Qualification deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete all qualifications
exports.deleteAllQualifications = async (req, res) => {
  try {
    await Qualification.deleteMany();
    res.json({ message: 'All qualifications deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};