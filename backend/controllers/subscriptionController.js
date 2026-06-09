import Subscription from '../models/Subscription.js';
import Company from '../models/Company.js';

// Price plan lookup
const PLAN_PRICES = {
  'Starter Plan': { Monthly: 499, Yearly: 4990 },
  'Professional Plan': { Monthly: 999, Yearly: 9990 },
  'Business Plan': { Monthly: 2499, Yearly: 24990 },
  'Enterprise Plan': { Monthly: 9999, Yearly: 99990 }, // fallback values
};

// @desc    Get subscriptions (scoped)
// @route   GET /api/subscriptions
// @access  Private
export const getSubscriptions = async (req, res, next) => {
  try {
    let query = {};

    if (req.user.role !== 'Super Admin') {
      if (!req.user.companyId) {
        return res.json([]);
      }
      query.companyId = req.user.companyId;
    }

    const subscriptions = await Subscription.find(query)
      .populate('companyId', 'companyName industry contactEmail')
      .sort({ createdAt: -1 });

    res.json(subscriptions);
  } catch (error) {
    next(error);
  }
};

// @desc    Create / Upgrade / Downgrade Subscription
// @route   POST /api/subscriptions
// @access  Private (Super Admin, Admin only)
export const createOrUpdateSubscription = async (req, res, next) => {
  try {
    const { companyId, planName, billingCycle, customAmount } = req.body;

    let targetCompanyId = companyId;

    // Admin scoping
    if (req.user.role === 'Admin') {
      targetCompanyId = req.user.companyId;
    } else if (req.user.role !== 'Super Admin') {
      res.status(403);
      throw new Error('Not authorized to manage subscriptions');
    }

    if (!targetCompanyId) {
      res.status(400);
      throw new Error('Company ID is required');
    }

    const company = await Company.findById(targetCompanyId);
    if (!company) {
      res.status(404);
      throw new Error('Company not found');
    }

    // Determine amount
    const cycle = billingCycle || 'Monthly';
    let amount = PLAN_PRICES[planName]?.[cycle] || 499;

    if (planName === 'Enterprise Plan' && customAmount !== undefined) {
      amount = Number(customAmount);
    }

    // Calculate dates
    const startDate = new Date();
    const endDate = new Date();
    if (cycle === 'Monthly') {
      endDate.setMonth(endDate.getMonth() + 1);
    } else {
      endDate.setFullYear(endDate.getFullYear() + 1);
    }

    // Cancel existing active subscriptions for this company
    await Subscription.updateMany(
      { companyId: targetCompanyId, status: 'Active' },
      { status: 'Expired' }
    );

    // Create new subscription
    const newSubscription = await Subscription.create({
      companyId: targetCompanyId,
      planName,
      amount,
      billingCycle: cycle,
      startDate,
      endDate,
      status: 'Active',
    });

    // Update Company subscription state
    company.subscriptionPlan = planName;
    company.status = 'Active';
    await company.save();

    res.status(201).json(newSubscription);
  } catch (error) {
    next(error);
  }
};

// @desc    Update subscription status
// @route   PUT /api/subscriptions/:id
// @access  Private (Super Admin, Admin only)
export const updateSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findById(req.params.id);
    if (!subscription) {
      res.status(404);
      throw new Error('Subscription not found');
    }

    // Scoping check
    if (req.user.role === 'Admin' && req.user.companyId.toString() !== subscription.companyId.toString()) {
      res.status(403);
      throw new Error('Not authorized to update this subscription');
    } else if (req.user.role !== 'Super Admin' && req.user.role !== 'Admin') {
      res.status(403);
      throw new Error('Not authorized');
    }

    const { status } = req.body;
    if (status) {
      subscription.status = status;
      
      // If subscription cancelled/expired, update company plan/status accordingly
      if (status === 'Expired' || status === 'Cancelled') {
        const company = await Company.findById(subscription.companyId);
        if (company) {
          company.status = 'Inactive';
          await company.save();
        }
      }
    }

    const updatedSubscription = await subscription.save();
    res.json(updatedSubscription);
  } catch (error) {
    next(error);
  }
};
