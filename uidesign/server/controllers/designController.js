const Design = require('../models/Design');

// @desc    Get all designs
// @route   GET /api/designs
// @access  Public
exports.getDesigns = async (req, res, next) => {
  try {
    const { category, tag, search, sort } = req.query;
    let query = {};

    if (category) query.category = category;
    if (tag) query.tags = { $in: [tag] };
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
      ];
    }

    let result = Design.find(query).populate('user', 'name avatar');

    // Sort
    if (sort === 'Newest') {
      result = result.sort('-createdAt');
    } else if (sort === 'Trending') {
      result = result.sort('-likes');
    } else {
      result = result.sort('-createdAt');
    }

    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 12;
    const startIndex = (page - 1) * limit;
    const total = await Design.countDocuments(query);

    result = result.skip(startIndex).limit(limit);

    const designs = await result;

    res.status(200).json({
      success: true,
      count: designs.length,
      total,
      data: designs,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get single design
// @route   GET /api/designs/:id
// @access  Public
exports.getDesign = async (req, res, next) => {
  try {
    const design = await Design.findById(req.params.id).populate('user', 'name avatar bio links');

    if (!design) {
      return res.status(404).json({ success: false, error: 'Design not found' });
    }

    res.status(200).json({ success: true, data: design });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Create new design
// @route   POST /api/designs
// @access  Private
exports.createDesign = async (req, res, next) => {
  try {
    // Add user to req.body
    req.body.user = req.user.id;

    const design = await Design.create(req.body);

    res.status(201).json({ success: true, data: design });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Update design
// @route   PUT /api/designs/:id
// @access  Private
exports.updateDesign = async (req, res, next) => {
  try {
    let design = await Design.findById(req.params.id);

    if (!design) {
      return res.status(404).json({ success: false, error: 'Design not found' });
    }

    // Make sure user is design owner
    if (design.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, error: 'Not authorized to update this design' });
    }

    design = await Design.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, data: design });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Delete design
// @route   DELETE /api/designs/:id
// @access  Private
exports.deleteDesign = async (req, res, next) => {
  try {
    const design = await Design.findById(req.params.id);

    if (!design) {
      return res.status(404).json({ success: false, error: 'Design not found' });
    }

    // Make sure user is design owner
    if (design.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, error: 'Not authorized to delete this design' });
    }

    await design.deleteOne();

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
