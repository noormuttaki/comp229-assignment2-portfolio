const express = require('express');
const router = express.Router();
const qualificationController = require('../controllers/QualificationController.js');

router.get('/', qualificationController.getAllQualifications);
router.get('/:id', qualificationController.getQualificationById);
router.post('/', qualificationController.createQualification);
router.put('/:id', qualificationController.updateQualification);
router.delete('/:id', qualificationController.deleteQualification);
router.delete('/', qualificationController.deleteAllQualifications);

module.exports = router;