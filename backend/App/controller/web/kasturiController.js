const { Property } = require('../../model/propertyModel');
const { Inquiry } = require('../../model/inquiryModel');
const { KasturiTestimonial } = require('../../model/kasturiTestimonialModel');

// Get all properties with filters
const getProperties = async (req, res) => {
  try {
    const { type, listingType, minPrice, maxPrice, search, featured } = req.query;
    let query = { isActive: true };

    if (type && type !== 'all') {
      query.type = type;
    }
    if (listingType) {
      query.listingType = listingType;
    }
    if (featured) {
      query.featured = featured === 'true';
    }
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { subType: { $regex: search, $options: 'i' } }
      ];
    }

    const properties = await Property.find(query).sort({ createdAt: -1 });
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

// Get single property by slug
const getPropertyBySlug = async (req, res) => {
  try {
    const property = await Property.findOne({ slug: req.params.slug, isActive: true });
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

// Submit dynamic inquiry
const createInquiry = async (req, res) => {
  try {
    const { name, email, phone, message, propertyId } = req.body;
    const inquiry = new Inquiry({
      name,
      email,
      phone,
      message,
      propertyId: propertyId || null
    });

    await inquiry.save();
    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully. We will get back to you soon!',
      data: inquiry
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get active testimonials
const getTestimonials = async (req, res) => {
  try {
    const testimonials = await KasturiTestimonial.find({ isActive: true });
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

module.exports = {
  getProperties,
  getPropertyBySlug,
  createInquiry,
  getTestimonials
};
