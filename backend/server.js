import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dns from 'dns';
import connectDB from './config/db.js';

dns.setServers(['8.8.8.8', '1.1.1.1']);
dns.setDefaultResultOrder('ipv4first');

// Middleware imports
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import companyRoutes from './routes/companyRoutes.js';
import subscriptionRoutes from './routes/subscriptionRoutes.js';
import invoiceRoutes from './routes/invoiceRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';

// Models for seed endpoint
import User from './models/User.js';
import Company from './models/Company.js';
import Subscription from './models/Subscription.js';
import Invoice from './models/Invoice.js';
import Payment from './models/Payment.js';

// Initialize dotenv
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Base API route status
app.get('/api/status', (req, res) => {
  res.json({ status: 'API is running successfully', env: process.env.NODE_ENV });
});

// Seed endpoint for instant demo onboarding
app.post('/api/seed', async (req, res, next) => {
  try {
    // Delete existing records to perform a clean seed
    await User.deleteMany({});
    await Company.deleteMany({});
    await Subscription.deleteMany({});
    await Invoice.deleteMany({});
    await Payment.deleteMany({});

    console.log('Database cleared for seeding...');

    // 1. Create Super Admin
    const superAdmin = await User.create({
      name: 'Sarah Connor',
      email: 'superadmin@billflow.com',
      password: 'password123',
      role: 'Super Admin',
      companyId: null,
    });

    // 2. Create Companies
    const company1 = await Company.create({
      companyName: 'Acme Logistics',
      industry: 'Supply Chain',
      address: '100 Industrial Parkway, Chicago, IL',
      contactEmail: 'billing@acmelogistics.com',
      subscriptionPlan: 'Business Plan',
      status: 'Active',
    });

    const company2 = await Company.create({
      companyName: 'Stark Industries',
      industry: 'Defense & Aerospace',
      address: '200 Stark Tower, New York, NY',
      contactEmail: 'pepper@stark.com',
      subscriptionPlan: 'Enterprise Plan',
      status: 'Active',
    });

    const company3 = await Company.create({
      companyName: 'Daily Planet',
      industry: 'Media & News',
      address: '555 Metropolis Ave, Metropolis',
      contactEmail: 'perry.white@dailyplanet.com',
      subscriptionPlan: 'Starter Plan',
      status: 'Active',
    });

    const company4 = await Company.create({
      companyName: 'Oscorp Biotech',
      industry: 'Healthcare',
      address: '350 Oscorp Blvd, Boston, MA',
      contactEmail: 'finance@oscorp.com',
      subscriptionPlan: 'Professional Plan',
      status: 'Suspended',
    });

    // 3. Create Users
    // Acme Logistics
    const userAcmeAdmin = await User.create({
      name: 'Peter Parker',
      email: 'admin@acme.com',
      password: 'password123',
      role: 'Admin',
      companyId: company1._id,
    });

    const userAcmeManager = await User.create({
      name: 'Ned Leeds',
      email: 'manager@acme.com',
      password: 'password123',
      role: 'Manager',
      companyId: company1._id,
    });

    const userAcmeEmployee = await User.create({
      name: 'Gwen Stacy',
      email: 'employee@acme.com',
      password: 'password123',
      role: 'Employee',
      companyId: company1._id,
    });

    // Stark Industries
    const userStarkAdmin = await User.create({
      name: 'Pepper Potts',
      email: 'admin@stark.com',
      password: 'password123',
      role: 'Admin',
      companyId: company2._id,
    });

    // Daily Planet
    const userPlanetAdmin = await User.create({
      name: 'Clark Kent',
      email: 'admin@planet.com',
      password: 'password123',
      role: 'Admin',
      companyId: company3._id,
    });

    // 4. Create Subscriptions
    // Acme (Business Plan, Monthly, 2499)
    await Subscription.create({
      companyId: company1._id,
      planName: 'Business Plan',
      amount: 2499,
      billingCycle: 'Monthly',
      startDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      status: 'Active',
    });

    // Stark (Enterprise Plan, Yearly, 99990)
    await Subscription.create({
      companyId: company2._id,
      planName: 'Enterprise Plan',
      amount: 99990,
      billingCycle: 'Yearly',
      startDate: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 185 * 24 * 60 * 60 * 1000),
      status: 'Active',
    });

    // Daily Planet (Starter Plan, Monthly, 499)
    await Subscription.create({
      companyId: company3._id,
      planName: 'Starter Plan',
      amount: 499,
      billingCycle: 'Monthly',
      startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
      status: 'Active',
    });

    // Oscorp (Professional Plan, Monthly, 999, Expired)
    await Subscription.create({
      companyId: company4._id,
      planName: 'Professional Plan',
      amount: 999,
      billingCycle: 'Monthly',
      startDate: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      status: 'Expired',
    });

    // 5. Create Invoices and Payments
    // Acme Invoice 1 (Paid)
    const invAcme1 = await Invoice.create({
      invoiceNumber: 'INV-20260401-1111',
      companyId: company1._id,
      amount: 2499,
      tax: 449.82,
      totalAmount: 2948.82,
      dueDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
      status: 'Paid',
    });

    await Payment.create({
      invoiceId: invAcme1._id,
      companyId: company1._id,
      amountPaid: 2948.82,
      paymentMethod: 'Credit Card',
      paymentDate: new Date(Date.now() - 46 * 24 * 60 * 60 * 1000),
      transactionId: 'TXN-20260401-445892',
      paymentStatus: 'Successful',
    });

    // Acme Invoice 2 (Pending)
    await Invoice.create({
      invoiceNumber: 'INV-20260501-2222',
      companyId: company1._id,
      amount: 2499,
      tax: 449.82,
      totalAmount: 2948.82,
      dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      status: 'Pending',
    });

    // Stark Invoice 1 (Paid, Large Enterprise Plan amount)
    const invStark1 = await Invoice.create({
      invoiceNumber: 'INV-20260101-3333',
      companyId: company2._id,
      amount: 99990,
      tax: 17998.2,
      totalAmount: 117988.2,
      dueDate: new Date(Date.now() - 175 * 24 * 60 * 60 * 1000),
      status: 'Paid',
    });

    await Payment.create({
      invoiceId: invStark1._id,
      companyId: company2._id,
      amountPaid: 117988.2,
      paymentMethod: 'Bank Transfer',
      paymentDate: new Date(Date.now() - 176 * 24 * 60 * 60 * 1000),
      transactionId: 'TXN-20260101-789012',
      paymentStatus: 'Successful',
    });

    // Daily Planet Invoice 1 (Paid)
    const invPlanet1 = await Invoice.create({
      invoiceNumber: 'INV-20260515-4444',
      companyId: company3._id,
      amount: 499,
      tax: 89.82,
      totalAmount: 588.82,
      dueDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      status: 'Paid',
    });

    await Payment.create({
      invoiceId: invPlanet1._id,
      companyId: company3._id,
      amountPaid: 588.82,
      paymentMethod: 'UPI',
      paymentDate: new Date(Date.now() - 16 * 24 * 60 * 60 * 1000),
      transactionId: 'TXN-20260515-998811',
      paymentStatus: 'Successful',
    });

    // Daily Planet Invoice 2 (Overdue)
    await Invoice.create({
      invoiceNumber: 'INV-20260530-5555',
      companyId: company3._id,
      amount: 499,
      tax: 89.82,
      totalAmount: 588.82,
      dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      status: 'Overdue',
    });

    // Oscorp Invoice 1 (Pending)
    await Invoice.create({
      invoiceNumber: 'INV-20260420-6666',
      companyId: company4._id,
      amount: 999,
      tax: 179.82,
      totalAmount: 1178.82,
      dueDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      status: 'Pending',
    });

    res.status(201).json({
      message: 'Demo database seeded successfully!',
      users: {
        superadmin: 'superadmin@billflow.com / password123',
        acmeAdmin: 'admin@acme.com / password123',
        acmeManager: 'manager@acme.com / password123',
        acmeEmployee: 'employee@acme.com / password123',
      },
    });
  } catch (error) {
    next(error);
  }
});

// Routes registration
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/payments', paymentRoutes);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static assets
const distPath = path.join(__dirname, '../frontend/dist');
app.use(express.static(distPath));

// For all non-API routes, fallback to serve frontend index.html
app.get('*', (req, res, next) => {
  if (req.originalUrl.startsWith('/api')) {
    next();
  } else {
    res.sendFile(path.join(distPath, 'index.html'));
  }
});

// Error Middlewares
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
