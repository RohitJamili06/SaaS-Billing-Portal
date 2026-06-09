import express from 'express';
import { getSubscriptions, createOrUpdateSubscription, updateSubscription } from '../controllers/subscriptionController.js';
import protect from '../middleware/authMiddleware.js';
import authorize from '../middleware/roleMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getSubscriptions)
  .post(protect, authorize('Super Admin', 'Admin'), createOrUpdateSubscription);

router.route('/:id')
  .put(protect, authorize('Super Admin', 'Admin'), updateSubscription);

export default router;
