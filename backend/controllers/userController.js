import User from '../models/User.js';
import Company from '../models/Company.js';

// @desc    Get all users (scoped by role and company)
// @route   GET /api/users
// @access  Private
export const getUsers = async (req, res, next) => {
  try {
    let query = {};
    const { role, companyId, search } = req.query;

    // Scoping based on Role
    if (req.user.role === 'Super Admin') {
      if (companyId) query.companyId = companyId;
      if (role) query.role = role;
    } else if (['Admin', 'Manager'].includes(req.user.role)) {
      query.companyId = req.user.companyId;
      if (role) query.role = role;
    } else {
      // Employees can only view themselves
      query._id = req.user._id;
    }

    // Search query
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const users = await User.find(query)
      .populate('companyId', 'companyName industry')
      .select('-password');

    res.json(users);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new user
// @route   POST /api/users
// @access  Private (Super Admin, Admin only)
export const createUser = async (req, res, next) => {
  try {
    const { name, email, password, role, companyId } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    let finalCompanyId = companyId;
    let finalRole = role || 'Employee';

    // Scoping check for creating users
    if (req.user.role === 'Admin') {
      finalCompanyId = req.user.companyId; // Force Admin's companyId
      if (role === 'Super Admin') {
        res.status(403);
        throw new Error('Admins cannot create Super Admin users');
      }
    } else if (req.user.role !== 'Super Admin') {
      res.status(403);
      throw new Error('Not authorized to create users');
    }

    const user = await User.create({
      name,
      email,
      password,
      role: finalRole,
      companyId: finalCompanyId,
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      companyId: user.companyId,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user details
// @route   PUT /api/users/:id
// @access  Private (Owner, Admin, Super Admin)
export const updateUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.id || req.params.id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    // Role boundaries for updating user details
    const isOwner = req.user._id.toString() === user._id.toString();
    const isSuperAdmin = req.user.role === 'Super Admin';
    const isAdminOfSameCompany =
      req.user.role === 'Admin' &&
      req.user.companyId &&
      user.companyId &&
      req.user.companyId.toString() === user.companyId.toString();

    if (!isOwner && !isSuperAdmin && !isAdminOfSameCompany) {
      res.status(403);
      throw new Error('Not authorized to update this user');
    }

    const { name, email, password, role, companyId } = req.body;

    user.name = name || user.name;
    user.email = email || user.email;

    // Super Admin and Admin can update roles and company ids
    if (isSuperAdmin) {
      if (role) user.role = role;
      if (companyId !== undefined) user.companyId = companyId || null;
    } else if (isAdminOfSameCompany) {
      if (role && role !== 'Super Admin') user.role = role;
      // Admins cannot change company ids
    }

    // Update password if supplied
    if (password) {
      user.password = password;
    }

    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      companyId: updatedUser.companyId,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private (Super Admin, Admin only)
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    const isSuperAdmin = req.user.role === 'Super Admin';
    const isAdminOfSameCompany =
      req.user.role === 'Admin' &&
      req.user.companyId &&
      user.companyId &&
      req.user.companyId.toString() === user.companyId.toString();

    if (!isSuperAdmin && !isAdminOfSameCompany) {
      res.status(403);
      throw new Error('Not authorized to delete this user');
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    next(error);
  }
};
