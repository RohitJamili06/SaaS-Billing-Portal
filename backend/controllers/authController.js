import User from '../models/User.js';
import Company from '../models/Company.js';
import jwt from 'jsonwebtoken';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d',
  });
};

// @desc    Register a new user & company (optional)
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role, companyName, industry, address, contactEmail, companyId } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    let finalCompanyId = companyId || null;
    let finalRole = role || 'Employee';

    // If companyName is provided, register a company first, then set user as its Admin
    if (companyName) {
      const company = await Company.create({
        companyName,
        industry: industry || 'Tech & SaaS',
        address: address || 'Global',
        contactEmail: contactEmail || email,
        subscriptionPlan: 'Starter Plan',
        status: 'Active',
      });
      finalCompanyId = company._id;
      finalRole = 'Admin';
    }

    // Special auto-bootstrap helper: Make first registered user in the DB a Super Admin
    const isFirstUser = (await User.countDocuments({})) === 0;
    if (isFirstUser) {
      finalRole = 'Super Admin';
      finalCompanyId = null;
    }

    const user = await User.create({
      name,
      email,
      password,
      role: finalRole,
      companyId: finalCompanyId,
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        companyId: user.companyId,
        token: generateToken(user._id),
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).populate('companyId');

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        companyId: user.companyId ? user.companyId._id : null,
        company: user.companyId,
        token: generateToken(user._id),
      });
    } else {
      res.status(401);
      throw new Error('Invalid email or password');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
export const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('companyId');
    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        companyId: user.companyId ? user.companyId._id : null,
        company: user.companyId,
      });
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } catch (error) {
    next(error);
  }
};
