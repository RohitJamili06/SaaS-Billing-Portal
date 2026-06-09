import Invoice from '../models/Invoice.js';
import Company from '../models/Company.js';

// Helper to generate unique invoice numbers
const generateInvoiceNumber = () => {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `INV-${dateStr}-${rand}`;
};

// @desc    Get invoices (scoped)
// @route   GET /api/invoices
// @access  Private
export const getInvoices = async (req, res, next) => {
  try {
    let query = {};
    const { status, search } = req.query;

    if (req.user.role !== 'Super Admin') {
      if (!req.user.companyId) {
        return res.json([]);
      }
      query.companyId = req.user.companyId;
    }

    if (status) {
      query.status = status;
    }

    // Filter by invoice number search
    if (search) {
      query.invoiceNumber = { $regex: search, $options: 'i' };
    }

    const invoices = await Invoice.find(query)
      .populate('companyId', 'companyName contactEmail industry')
      .sort({ createdAt: -1 });

    res.json(invoices);
  } catch (error) {
    next(error);
  }
};

// @desc    Get invoice by ID
// @route   GET /api/invoices/:id
// @access  Private
export const getInvoiceById = async (req, res, next) => {
  try {
    const invoice = await Invoice.findById(req.params.id).populate('companyId', 'companyName industry address contactEmail');
    if (!invoice) {
      res.status(404);
      throw new Error('Invoice not found');
    }

    // Access control
    if (req.user.role !== 'Super Admin') {
      if (!req.user.companyId || req.user.companyId.toString() !== invoice.companyId._id.toString()) {
        res.status(403);
        throw new Error('Not authorized to view this invoice');
      }
    }

    res.json(invoice);
  } catch (error) {
    next(error);
  }
};

// @desc    Create new invoice
// @route   POST /api/invoices
// @access  Private (Super Admin, Admin only)
export const createInvoice = async (req, res, next) => {
  try {
    const { companyId, amount, taxRate, dueDate } = req.body;

    let targetCompanyId = companyId;

    if (req.user.role === 'Admin') {
      targetCompanyId = req.user.companyId;
    } else if (req.user.role !== 'Super Admin') {
      res.status(403);
      throw new Error('Not authorized to generate invoices');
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

    const amt = Number(amount);
    const rate = taxRate !== undefined ? Number(taxRate) : 18; // default 18% tax
    const taxAmt = Math.round(amt * (rate / 100) * 100) / 100;
    const total = amt + taxAmt;

    const invoice = await Invoice.create({
      invoiceNumber: generateInvoiceNumber(),
      companyId: targetCompanyId,
      amount: amt,
      tax: taxAmt,
      totalAmount: total,
      dueDate: dueDate || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // default 14 days
      status: 'Pending',
    });

    res.status(201).json(invoice);
  } catch (error) {
    next(error);
  }
};

// @desc    Update invoice status / details
// @route   PUT /api/invoices/:id
// @access  Private (Super Admin, Admin only)
export const updateInvoice = async (req, res, next) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) {
      res.status(404);
      throw new Error('Invoice not found');
    }

    // Access control
    if (req.user.role === 'Admin' && req.user.companyId.toString() !== invoice.companyId.toString()) {
      res.status(403);
      throw new Error('Not authorized to modify this invoice');
    } else if (req.user.role !== 'Super Admin' && req.user.role !== 'Admin') {
      res.status(403);
      throw new Error('Not authorized');
    }

    const { status, amount, taxRate, dueDate } = req.body;

    if (status) invoice.status = status;
    if (dueDate) invoice.dueDate = dueDate;

    if (amount !== undefined) {
      const amt = Number(amount);
      const rate = taxRate !== undefined ? Number(taxRate) : 18;
      const taxAmt = Math.round(amt * (rate / 100) * 100) / 100;
      
      invoice.amount = amt;
      invoice.tax = taxAmt;
      invoice.totalAmount = amt + taxAmt;
    }

    const updatedInvoice = await invoice.save();
    res.json(updatedInvoice);
  } catch (error) {
    next(error);
  }
};
