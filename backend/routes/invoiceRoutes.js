import express from 'express';
import { getInvoices, getInvoiceById, createInvoice, updateInvoice } from '../controllers/invoiceController.js';
import protect from '../middleware/authMiddleware.js';
import authorize from '../middleware/roleMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getInvoices)
  .post(protect, authorize('Super Admin', 'Admin'), createInvoice);

router.route('/:id')
  .get(protect, getInvoiceById)
  .put(protect, authorize('Super Admin', 'Admin'), updateInvoice);

export default router;
