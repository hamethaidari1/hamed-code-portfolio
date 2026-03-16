const express = require('express'); 
const router = express.Router(); 
const multer = require('multer'); 
const path = require('path'); 
const fs = require('fs'); 
const { verifyToken } = require('../middleware/auth'); 

const uploadDir = 'uploads/projects'; 
if (!fs.existsSync(uploadDir)) { 
  fs.mkdirSync(uploadDir, { recursive: true }); 
} 

const storage = multer.diskStorage({ 
  destination: (req, file, cb) => { 
    cb(null, uploadDir); 
  }, 
  filename: (req, file, cb) => { 
    const unique = Date.now() + '-' + 
      Math.round(Math.random() * 1E9); 
    cb(null, unique + path.extname(file.originalname)); 
  } 
}); 

const fileFilter = (req, file, cb) => { 
  const allowed = ['image/jpeg', 'image/png', 
                   'image/webp', 'image/gif']; 
  if (allowed.includes(file.mimetype)) { 
    cb(null, true); 
  } else { 
    cb(new Error('Only images allowed'), false); 
  } 
}; 

const upload = multer({ 
  storage, 
  fileFilter, 
  limits: { fileSize: 5 * 1024 * 1024 } 
}); 

router.post('/', verifyToken, 
  upload.single('image'), 
  (req, res) => { 
    if (!req.file) { 
      return res.status(400).json({ 
        error: 'No file uploaded' 
      }); 
    } 
    const url = `/uploads/projects/${req.file.filename}`; 
    res.json({ url, filename: req.file.filename }); 
  } 
); 

module.exports = router;
