import express from 'express';
import { getUsers, createUser, updateUser, deleteUser } from '../controllers/userController.js';
import protect from '../middleware/authMiddleware.js';
import authorize from '../middleware/roleMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getUsers)
  .post(protect, authorize('Super Admin', 'Admin'), createUser);

router.route('/:id')
  .put(protect, updateUser)
  .delete(protect, authorize('Super Admin', 'Admin'), deleteUser);

export default router;
