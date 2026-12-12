import { Router } from 'express';
import {
  upload,
  uploadSingleImage,
  uploadMultipleImages,
  uploadTicketImages,
  getUploadInfo
} from '../controllers/upload.controller.js';

const router = Router();

// Multer error handling middleware
const handleMulterError = (error: any, req: any, res: any, next: any) => {
  console.error('Multer Error:', error);

  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      error: 'File size exceeds 5MB limit'
    });
  }

  if (error.code === 'LIMIT_FILE_COUNT') {
    return res.status(400).json({
      success: false,
      error: 'Maximum 10 files allowed'
    });
  }

  if (error.code === 'LIMIT_UNEXPECTED_FILE') {
    return res.status(400).json({
      success: false,
      error: 'Unexpected field name. Use "image" for single upload or "images" for multiple uploads'
    });
  }

  if (error.message === 'File too large') {
    return res.status(400).json({
      success: false,
      error: 'File size exceeds 5MB limit'
    });
  }

  if (error.message === 'Too many files') {
    return res.status(400).json({
      success: false,
      error: 'Maximum 10 files allowed'
    });
  }

  if (error.message && error.message.includes('File must be an image')) {
    return res.status(400).json({
      success: false,
      error: error.message
    });
  }

  if (error.message && error.message.includes('Supported formats')) {
    return res.status(400).json({
      success: false,
      error: error.message
    });
  }

  return res.status(400).json({
    success: false,
    error: error.message || 'File upload error'
  });
};

// GET /api/upload/info - Get upload configuration info
router.get('/info', getUploadInfo);

// POST /api/upload/single - Upload single image
router.post('/single', (req, res, next) => {
  upload.single('image')(req, res, (err) => {
    if (err) {
      return handleMulterError(err, req, res, next);
    }
    next();
  });
}, uploadSingleImage);

// POST /api/upload/multiple - Upload multiple images
router.post('/multiple', (req, res, next) => {
  upload.array('images', 10)(req, res, (err) => {
    if (err) {
      return handleMulterError(err, req, res, next);
    }
    next();
  });
}, uploadMultipleImages);

// POST /api/upload/ticket/:ticketId - Upload images for specific ticket
router.post('/ticket/:ticketId', (req, res, next) => {
  upload.array('images', 10)(req, res, (err) => {
    if (err) {
      return handleMulterError(err, req, res, next);
    }
    next();
  });
}, uploadTicketImages);

export default router;