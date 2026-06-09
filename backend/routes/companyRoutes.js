import express from 'express';
import { getCompanies, createCompany, updateCompany, deleteCompany } from '../controllers/companyController.js';
import protect from '../middleware/authMiddleware.js';
import authorize from '../middleware/roleMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getCompanies)
  .post(protect, authorize('Super Admin'), createCompany);

router.route('/:id')
  .put(protect, updateCompany)
  .delete(protect, authorize('Super Admin'), deleteCompany);

export default router;
