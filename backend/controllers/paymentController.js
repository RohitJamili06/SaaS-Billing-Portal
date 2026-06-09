import Payment from '../models/Payment.js';
import Invoice from '../models/Invoice.js';

// Helper to generate transaction IDs
const generateTransactionId = () => {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `TXN-${dateStr}-${rand}`;
};

// @desc    Get payments (scoped)
// @route   GET /api/payments
// @access  Private
export const getPayments = async (req, res, next) => {
  try {
    let query = {};
    const { status } = req.query;

    if (req.user.role !== 'Super Admin') {
      if (!req.user.companyId) {
        return res.json([]);
      }
      query.companyId = req.user.companyId;
    }

    if (status) {
      query.paymentStatus = status;
    }

    const payments = await Payment.find(query)
      .populate('invoiceId', 'invoiceNumber amount tax totalAmount')
      .populate('companyId', 'companyName industry')
      .sort({ createdAt: -1 });

    res.json(payments);
  } catch (error) {
    next(error);
  }
};

// @desc    Process a mock payment
// @route   POST /api/payments
// @access  Private
export const processPayment = async (req, res, next) => {
  try {
    const { invoiceId, paymentMethod, paymentStatus } = req.body;

    const invoice = await Invoice.findById(invoiceId);
    if (!invoice) {
      res.status(404);
      throw new Error('Invoice not found');
    }

    // Access control: Ensure user belongs to the company of the invoice
    if (req.user.role !== 'Super Admin') {
      if (!req.user.companyId || req.user.companyId.toString() !== invoice.companyId.toString()) {
        res.status(403);
        throw new Error('Not authorized to pay this invoice');
      }
    }

    const status = paymentStatus || 'Successful';
    const txnId = generateTransactionId();

    const payment = await Payment.create({
      invoiceId,
      companyId: invoice.companyId,
      amountPaid: invoice.totalAmount,
      paymentMethod: paymentMethod || 'Mock Payment',
      paymentStatus: status,
      transactionId: txnId,
    });

    // If payment is successful, mark invoice as Paid
    if (status === 'Successful') {
      invoice.status = 'Paid';
      await invoice.save();
    } else if (status === 'Failed') {
      // Keep invoice pending or mark failed if desired, usually remains pending for retry
      invoice.status = 'Pending';
      await invoice.save();
    }

    res.status(201).json(payment);
  } catch (error) {
    next(error);
  }
};
