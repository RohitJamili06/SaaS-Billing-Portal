import Company from '../models/Company.js';

// @desc    Get all companies (scopable)
// @route   GET /api/companies
// @access  Private
export const getCompanies = async (req, res, next) => {
  try {
    let query = {};
    const { search, status } = req.query;

    if (req.user.role !== 'Super Admin') {
      if (!req.user.companyId) {
        return res.json([]); // No company associated
      }
      query._id = req.user.companyId;
    } else {
      // Super Admin filters
      if (status) query.status = status;
    }

    if (search) {
      query.companyName = { $regex: search, $options: 'i' };
    }

    const companies = await Company.find(query);
    res.json(companies);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new company
// @route   POST /api/companies
// @access  Private (Super Admin only)
export const createCompany = async (req, res, next) => {
  try {
    if (req.user.role !== 'Super Admin') {
      res.status(403);
      throw new Error('Not authorized to create companies');
    }

    const { companyName, industry, address, contactEmail, subscriptionPlan, status } = req.body;

    const company = await Company.create({
      companyName,
      industry: industry || 'Tech',
      address: address || 'Global',
      contactEmail,
      subscriptionPlan: subscriptionPlan || 'Starter Plan',
      status: status || 'Active',
    });

    res.status(201).json(company);
  } catch (error) {
    next(error);
  }
};

// @desc    Update company details
// @route   PUT /api/companies/:id
// @access  Private (Super Admin, Admin of that company)
export const updateCompany = async (req, res, next) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      res.status(404);
      throw new Error('Company not found');
    }

    // Authorization check
    const isSuperAdmin = req.user.role === 'Super Admin';
    const isAdminOfSameCompany =
      req.user.role === 'Admin' &&
      req.user.companyId &&
      req.user.companyId.toString() === company._id.toString();

    if (!isSuperAdmin && !isAdminOfSameCompany) {
      res.status(403);
      throw new Error('Not authorized to update this company');
    }

    const { companyName, industry, address, contactEmail, subscriptionPlan, status } = req.body;

    company.companyName = companyName || company.companyName;
    company.industry = industry || company.industry;
    company.address = address || company.address;
    company.contactEmail = contactEmail || company.contactEmail;

    // Only Super Admin can change plan and status directly via Company CRUD
    if (isSuperAdmin) {
      if (subscriptionPlan) company.subscriptionPlan = subscriptionPlan;
      if (status) company.status = status;
    }

    const updatedCompany = await company.save();
    res.json(updatedCompany);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete company
// @route   DELETE /api/companies/:id
// @access  Private (Super Admin only)
export const deleteCompany = async (req, res, next) => {
  try {
    if (req.user.role !== 'Super Admin') {
      res.status(403);
      throw new Error('Not authorized to delete companies');
    }

    const company = await Company.findById(req.params.id);
    if (!company) {
      res.status(404);
      throw new Error('Company not found');
    }

    await Company.findByIdAndDelete(req.params.id);
    res.json({ message: 'Company deleted successfully' });
  } catch (error) {
    next(error);
  }
};
