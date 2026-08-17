const slugify = require('slugify');
const { Property } = require('../../model/propertyModel');
const { Inquiry } = require('../../model/inquiryModel');
const { KasturiTestimonial } = require('../../model/kasturiTestimonialModel');

// Get admin stats
const getStats = async (req, res) => {
  try {
    const totalProperties = await Property.countDocuments();
    const totalInquiries = await Inquiry.countDocuments();
    const newInquiries = await Inquiry.countDocuments({ status: 'new' });
    const totalTestimonials = await KasturiTestimonial.countDocuments();

    res.status(200).json({
      success: true,
      data: {
        totalProperties,
        totalInquiries,
        newInquiries,
        totalTestimonials
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Properties CRUD
const createProperty = async (req, res) => {
  try {
    const { title, description, price, priceLabel, area, areaUnit, type, subType, listingType, location, address, amenities, featured } = req.body;
    
    let images = [];
    if (req.files) {
      images = req.files.map(file => file.filename);
    } else if (req.file) {
      images = [req.file.filename];
    }

    const slug = slugify(title, { lower: true, strict: true }) + '-' + Date.now();

    const parsedAmenities = typeof amenities === 'string' ? amenities.split(',').map(a => a.trim()) : amenities;

    const property = new Property({
      title,
      slug,
      description,
      price: Number(price),
      priceLabel,
      area: Number(area),
      areaUnit,
      type,
      subType,
      listingType,
      location,
      address,
      images,
      amenities: parsedAmenities || [],
      featured: featured === 'true' || featured === true
    });

    await property.save();
    res.status(201).json({
      success: true,
      message: 'Property created successfully',
      data: property
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getAdminProperties = async (req, res) => {
  try {
    const properties = await Property.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: properties
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }
    res.status(200).json({
      success: true,
      data: property
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateProperty = async (req, res) => {
  try {
    const { title, description, price, priceLabel, area, areaUnit, type, subType, listingType, location, address, amenities, featured, existingImages } = req.body;
    const propertyId = req.params.id;

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    let images = [];
    if (existingImages) {
      images = typeof existingImages === 'string' ? [existingImages] : existingImages;
    }

    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => file.filename);
      images = [...images, ...newImages];
    }

    const parsedAmenities = typeof amenities === 'string' ? amenities.split(',').map(a => a.trim()) : amenities;

    if (title && title !== property.title) {
      property.slug = slugify(title, { lower: true, strict: true }) + '-' + Date.now();
      property.title = title;
    }

    property.description = description || property.description;
    property.price = price !== undefined ? Number(price) : property.price;
    property.priceLabel = priceLabel || property.priceLabel;
    property.area = area !== undefined ? Number(area) : property.area;
    property.areaUnit = areaUnit || property.areaUnit;
    property.type = type || property.type;
    property.subType = subType || property.subType;
    property.listingType = listingType || property.listingType;
    property.location = location || property.location;
    property.address = address || property.address;
    property.images = images;
    property.amenities = parsedAmenities || property.amenities;
    property.featured = featured !== undefined ? (featured === 'true' || featured === true) : property.featured;

    await property.save();
    res.status(200).json({
      success: true,
      message: 'Property updated successfully',
      data: property
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const deleteProperty = async (req, res) => {
  try {
    const { id } = req.body;
    await Property.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: 'Property deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const changePropertyStatus = async (req, res) => {
  try {
    const { id, isActive } = req.body;
    const property = await Property.findByIdAndUpdate(id, { isActive }, { new: true });
    res.status(200).json({
      success: true,
      message: 'Property status updated successfully',
      data: property
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Inquiries admin
const getInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find().populate('propertyId').sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: inquiries
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateInquiryStatus = async (req, res) => {
  try {
    const { id, status } = req.body;
    const inquiry = await Inquiry.findByIdAndUpdate(id, { status }, { new: true });
    res.status(200).json({
      success: true,
      message: 'Inquiry status updated successfully',
      data: inquiry
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const deleteInquiry = async (req, res) => {
  try {
    const { id } = req.body;
    await Inquiry.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: 'Inquiry deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Testimonials Admin
const createTestimonial = async (req, res) => {
  try {
    const { name, designation, review, rating } = req.body;
    const image = req.file ? req.file.filename : '';

    const testimonial = new KasturiTestimonial({
      name,
      designation,
      review,
      rating: Number(rating),
      image
    });

    await testimonial.save();
    res.status(201).json({
      success: true,
      message: 'Testimonial created successfully',
      data: testimonial
    });
    console.log(testimonial);
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getAdminTestimonials = async (req, res) => {
  try {
    const testimonials = await KasturiTestimonial.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: testimonials
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateTestimonial = async (req, res) => {
  try {
    const { name, designation, review, rating, existingImage } = req.body;
    const testimonialId = req.params.id;

    const testimonial = await KasturiTestimonial.findById(testimonialId);
    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: 'Testimonial not found'
      });
    }

    let image = existingImage || testimonial.image;
    if (req.file) {
      image = req.file.filename;
    }

    testimonial.name = name || testimonial.name;
    testimonial.designation = designation || testimonial.designation;
    testimonial.review = review || testimonial.review;
    testimonial.rating = rating !== undefined ? Number(rating) : testimonial.rating;
    testimonial.image = image;

    await testimonial.save();
    res.status(200).json({
      success: true,
      message: 'Testimonial updated successfully',
      data: testimonial
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const deleteTestimonial = async (req, res) => {
  try {
    const { id } = req.body;
    await KasturiTestimonial.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: 'Testimonial deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const changeTestimonialStatus = async (req, res) => {
  try {
    const { id, isActive } = req.body;
    const testimonial = await KasturiTestimonial.findByIdAndUpdate(id, { isActive }, { new: true });
    res.status(200).json({
      success: true,
      message: 'Testimonial status updated successfully',
      data: testimonial
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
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
};
