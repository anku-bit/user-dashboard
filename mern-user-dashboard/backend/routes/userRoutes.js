const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const ctrl = require('../controllers/userController');

// Multer setup
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

router.get('/', ctrl.getUsers);
router.get('/export-csv', ctrl.exportCSV);
router.get('/:id', ctrl.getUser);
router.post('/', upload.single('profilePic'), ctrl.createUser);
router.put('/:id', upload.single('profilePic'), ctrl.updateUser);
router.patch('/:id/status', ctrl.updateStatus);
router.delete('/:id', ctrl.deleteUser);

module.exports = router;
