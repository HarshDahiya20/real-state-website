const express = require('express');
const multer = require('multer');
const { fileUplaod } = require('../middleware/fileUpload');

// Controllers
const {
  getProperties,
  getPropertyBySlug,
  createInquiry,
  getTestimonials
} = require('../controller/web/kasturiController');

const {
  getStats,
  createProperty,
  getAdminProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
  changePropertyStatus,
  getInquiries,
  updateInquiryStatus,
  deleteInquiry,
  createTestimonial,
  getAdminTestimonials,
  updateTestimonial,
  deleteTestimonial,
  changeTestimonialStatus
} = require('../controller/admin/kasturiAdminController');

const router = express.Router();

// File upload setup
const propertyStorage = fileUplaod('properties');
const uploadProperty = multer({ storage: propertyStorage });

const testimonialStorage = fileUplaod('kasturi-testimonials');
const uploadTestimonial = multer({ storage: testimonialStorage });

// ---------------------- Public Web Routes ----------------------
router.get('/properties', getProperties);
router.get('/properties/:slug', getPropertyBySlug);
router.post('/inquiry', createInquiry);
router.get('/testimonials', getTestimonials);

// ---------------------- Admin Routes ----------------------
router.get('/admin/stats', getStats);

// Admin Properties
router.post('/admin/properties/add', uploadProperty.array('images', 10), createProperty);
router.get('/admin/properties/view', getAdminProperties);
router.get('/admin/properties/single-data/:id', getPropertyById);
router.put('/admin/properties/update/:id', uploadProperty.array('images', 10), updateProperty);
router.post('/admin/properties/delete', deleteProperty);
router.post('/admin/properties/change-status', changePropertyStatus);

// Admin Inquiries
router.get('/admin/inquiries/view', getInquiries);
router.post('/admin/inquiries/change-status', updateInquiryStatus);
router.post('/admin/inquiries/delete', deleteInquiry);

// Admin Testimonials
router.post('/admin/testimonials/add', uploadTestimonial.single('image'), createTestimonial);
router.get('/admin/testimonials/view', getAdminTestimonials);
router.put('/admin/testimonials/update/:id', uploadTestimonial.single('image'), updateTestimonial);
router.post('/admin/testimonials/delete', deleteTestimonial);
router.post('/admin/testimonials/change-status', changeTestimonialStatus);

module.exports = { kasturiRouter: router };
