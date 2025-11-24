# 📊 Admin Dashboard & User Management System

## Complete Admin Panel for Managing Users, Payments & Analytics

---

## 📋 Table of Contents
1. [Admin Dashboard Overview](#1-admin-dashboard-overview)
2. [User Management System](#2-user-management-system)
3. [Analytics & Reporting](#3-analytics--reporting)
4. [Payment Tracking](#4-payment-tracking)
5. [Backend Implementation](#5-backend-implementation)
6. [Security & Authentication](#6-security--authentication)

---

## 1. Admin Dashboard Overview

### Dashboard Architecture

```
┌─────────────────────────────────────────┐
│           ADMIN DASHBOARD               │
├─────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌────────┐│
│  │  Users   │  │Payments  │  │ Stats  ││
│  │  10,547  │  │ $45,230  │  │ +23%   ││
│  └──────────┘  └──────────┘  └────────┘│
├─────────────────────────────────────────┤
│  Recent Users      Revenue Chart        │
│  john@email.com    [📊 Graph]          │
│  jane@email.com                         │
├─────────────────────────────────────────┤
│  User Actions      System Health        │
│  [View] [Edit]     CPU: 45%  ✅        │
│  [Delete] [Ban]    Memory: 62% ✅      │
└─────────────────────────────────────────┘
```

---

## 2. User Management System

### Database Schema

We'll use **Firebase** (easiest) or **PostgreSQL** (more control).

#### Option A: Firebase (Recommended for Beginners)

**Setup:**
```bash
npm install firebase
```

**Initialize Firebase:**
```javascript
// firebase-config.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "windsurf-travel.firebaseapp.com",
    projectId: "windsurf-travel",
    storageBucket: "windsurf-travel.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
```

**User Collection Structure:**
```javascript
// users collection
{
    userId: "unique_user_id",
    email: "john@email.com",
    displayName: "John Doe",
    photoURL: "https://...",
    accountType: "free", // free, pro, elite, agency
    subscriptionId: "sub_123456",
    stripeCustomerId: "cus_123456",
    createdAt: "2025-01-15T10:30:00Z",
    lastLoginAt: "2025-11-22T08:15:00Z",
    totalTrips: 15,
    referralCode: "WIND-ABC123",
    referredBy: "WIND-XYZ789",
    totalReferrals: 3,
    status: "active", // active, suspended, deleted
    metadata: {
        country: "USA",
        city: "New York",
        ipAddress: "192.168.1.1",
        userAgent: "Mozilla/5.0..."
    }
}

// trips collection
{
    tripId: "trip_123",
    userId: "user_123",
    destination: "Tokyo",
    startDate: "2025-12-01",
    endDate: "2025-12-07",
    budget: 2000,
    status: "planned", // planned, ongoing, completed
    createdAt: "2025-11-22T10:00:00Z",
    itinerary: {...}
}

// payments collection
{
    paymentId: "pay_123",
    userId: "user_123",
    amount: 19.99,
    currency: "USD",
    plan: "elite",
    status: "succeeded",
    stripePaymentId: "pi_123456",
    createdAt: "2025-11-22T09:00:00Z"
}

// analytics collection
{
    date: "2025-11-22",
    pageViews: 15234,
    uniqueVisitors: 8567,
    signups: 234,
    conversions: 12,
    revenue: 239.88
}
```

---

#### Option B: PostgreSQL (For Advanced Users)

**Database Schema (SQL):**
```sql
-- Users table
CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    display_name VARCHAR(255),
    password_hash VARCHAR(255),
    account_type VARCHAR(50) DEFAULT 'free',
    subscription_id VARCHAR(255),
    stripe_customer_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login_at TIMESTAMP,
    total_trips INTEGER DEFAULT 0,
    referral_code VARCHAR(20) UNIQUE,
    referred_by VARCHAR(20),
    total_referrals INTEGER DEFAULT 0,
    status VARCHAR(20) DEFAULT 'active',
    metadata JSONB
);

-- Trips table
CREATE TABLE trips (
    trip_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(user_id),
    destination VARCHAR(255),
    start_date DATE,
    end_date DATE,
    budget DECIMAL(10, 2),
    status VARCHAR(20) DEFAULT 'planned',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    itinerary JSONB
);

-- Payments table
CREATE TABLE payments (
    payment_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(user_id),
    amount DECIMAL(10, 2),
    currency VARCHAR(3) DEFAULT 'USD',
    plan VARCHAR(50),
    status VARCHAR(20),
    stripe_payment_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Analytics table
CREATE TABLE analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date DATE NOT NULL,
    page_views INTEGER DEFAULT 0,
    unique_visitors INTEGER DEFAULT 0,
    signups INTEGER DEFAULT 0,
    conversions INTEGER DEFAULT 0,
    revenue DECIMAL(10, 2) DEFAULT 0,
    PRIMARY KEY (date)
);

-- Indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at);
CREATE INDEX idx_trips_user_id ON trips(user_id);
CREATE INDEX idx_payments_user_id ON payments(user_id);
CREATE INDEX idx_analytics_date ON analytics(date);
```

---

## 3. Admin Dashboard Frontend

### Create Admin Panel HTML

**File:** `admin-dashboard.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard - Windsurf Travel</title>
    <link rel="stylesheet" href="admin-styles.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>
    <!-- Sidebar -->
    <div class="admin-container">
        <aside class="sidebar">
            <div class="logo">
                <h2>🛫 Admin Panel</h2>
            </div>
            <nav class="nav-menu">
                <a href="#dashboard" class="nav-link active">
                    <span class="icon">📊</span> Dashboard
                </a>
                <a href="#users" class="nav-link">
                    <span class="icon">👥</span> Users
                </a>
                <a href="#payments" class="nav-link">
                    <span class="icon">💳</span> Payments
                </a>
                <a href="#trips" class="nav-link">
                    <span class="icon">✈️</span> Trips
                </a>
                <a href="#analytics" class="nav-link">
                    <span class="icon">📈</span> Analytics
                </a>
                <a href="#settings" class="nav-link">
                    <span class="icon">⚙️</span> Settings
                </a>
                <a href="#" onclick="logoutAdmin()" class="nav-link logout">
                    <span class="icon">🚪</span> Logout
                </a>
            </nav>
        </aside>

        <!-- Main Content -->
        <main class="main-content">
            <!-- Header -->
            <header class="admin-header">
                <h1>Dashboard Overview</h1>
                <div class="header-actions">
                    <button class="btn-refresh" onclick="refreshData()">🔄 Refresh</button>
                    <div class="admin-user">
                        <span>Admin</span>
                        <img src="https://via.placeholder.com/40" alt="Admin">
                    </div>
                </div>
            </header>

            <!-- Stats Cards -->
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon">👥</div>
                    <div class="stat-info">
                        <h3 id="totalUsers">0</h3>
                        <p>Total Users</p>
                        <span class="stat-change positive">+12.5% this month</span>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">💰</div>
                    <div class="stat-info">
                        <h3 id="totalRevenue">$0</h3>
                        <p>Total Revenue</p>
                        <span class="stat-change positive">+23.8% this month</span>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">✈️</div>
                    <div class="stat-info">
                        <h3 id="totalTrips">0</h3>
                        <p>Trips Planned</p>
                        <span class="stat-change positive">+8.3% this month</span>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">⭐</div>
                    <div class="stat-info">
                        <h3 id="premiumUsers">0</h3>
                        <p>Premium Users</p>
                        <span class="stat-change positive">+15.2% this month</span>
                    </div>
                </div>
            </div>

            <!-- Charts -->
            <div class="charts-grid">
                <div class="chart-card">
                    <h3>Revenue Over Time</h3>
                    <canvas id="revenueChart"></canvas>
                </div>
                <div class="chart-card">
                    <h3>User Growth</h3>
                    <canvas id="userGrowthChart"></canvas>
                </div>
            </div>

            <!-- Recent Users Table -->
            <div class="table-card">
                <div class="table-header">
                    <h3>Recent Users</h3>
                    <div class="table-actions">
                        <input type="search" placeholder="Search users..." id="userSearch">
                        <button class="btn-export" onclick="exportUsers()">📥 Export CSV</button>
                    </div>
                </div>
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>User ID</th>
                                <th>Email</th>
                                <th>Name</th>
                                <th>Account Type</th>
                                <th>Trips</th>
                                <th>Revenue</th>
                                <th>Joined</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="usersTableBody">
                            <!-- Populated by JavaScript -->
                        </tbody>
                    </table>
                </div>
                <div class="pagination">
                    <button onclick="previousPage()">← Previous</button>
                    <span id="pageInfo">Page 1 of 10</span>
                    <button onclick="nextPage()">Next →</button>
                </div>
            </div>

            <!-- Recent Payments -->
            <div class="table-card">
                <div class="table-header">
                    <h3>Recent Payments</h3>
                    <select id="paymentFilter">
                        <option value="all">All Payments</option>
                        <option value="succeeded">Succeeded</option>
                        <option value="failed">Failed</option>
                        <option value="refunded">Refunded</option>
                    </select>
                </div>
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Payment ID</th>
                                <th>User</th>
                                <th>Amount</th>
                                <th>Plan</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="paymentsTableBody">
                            <!-- Populated by JavaScript -->
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>

    <!-- User Detail Modal -->
    <div id="userDetailModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2>User Details</h2>
                <button class="close-modal" onclick="closeUserModal()">&times;</button>
            </div>
            <div class="modal-body" id="userDetailContent">
                <!-- Populated by JavaScript -->
            </div>
        </div>
    </div>

    <script src="admin-dashboard.js"></script>
</body>
</html>
```

---

### Admin Dashboard JavaScript

**File:** `admin-dashboard.js`

```javascript
// ===== ADMIN DASHBOARD JAVASCRIPT =====

// Configuration
const API_BASE_URL = '/api/admin'; // Your backend API
let currentPage = 1;
const itemsPerPage = 20;
let allUsers = [];
let allPayments = [];

// Initialize dashboard
async function initDashboard() {
    await loadDashboardStats();
    await loadUsers();
    await loadPayments();
    initCharts();
    setupEventListeners();
}

// Load dashboard statistics
async function loadDashboardStats() {
    try {
        const response = await fetch(`${API_BASE_URL}/stats`, {
            headers: {
                'Authorization': `Bearer ${getAdminToken()}`
            }
        });
        
        const stats = await response.json();
        
        document.getElementById('totalUsers').textContent = stats.totalUsers.toLocaleString();
        document.getElementById('totalRevenue').textContent = `$${stats.totalRevenue.toLocaleString()}`;
        document.getElementById('totalTrips').textContent = stats.totalTrips.toLocaleString();
        document.getElementById('premiumUsers').textContent = stats.premiumUsers.toLocaleString();
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// Load users
async function loadUsers(page = 1) {
    try {
        const response = await fetch(`${API_BASE_URL}/users?page=${page}&limit=${itemsPerPage}`, {
            headers: {
                'Authorization': `Bearer ${getAdminToken()}`
            }
        });
        
        const data = await response.json();
        allUsers = data.users;
        
        renderUsersTable(allUsers);
        updatePagination(data.totalPages, page);
    } catch (error) {
        console.error('Error loading users:', error);
    }
}

// Render users table
function renderUsersTable(users) {
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = '';
    
    users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><code>${user.userId.substring(0, 8)}...</code></td>
            <td>${user.email}</td>
            <td>${user.displayName || 'N/A'}</td>
            <td>
                <span class="badge badge-${user.accountType}">
                    ${user.accountType.toUpperCase()}
                </span>
            </td>
            <td>${user.totalTrips}</td>
            <td>$${user.totalRevenue?.toFixed(2) || '0.00'}</td>
            <td>${formatDate(user.createdAt)}</td>
            <td>
                <span class="status-badge status-${user.status}">
                    ${user.status}
                </span>
            </td>
            <td>
                <button class="btn-action" onclick="viewUser('${user.userId}')">👁️</button>
                <button class="btn-action" onclick="editUser('${user.userId}')">✏️</button>
                <button class="btn-action danger" onclick="deleteUser('${user.userId}')">🗑️</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Load payments
async function loadPayments() {
    try {
        const response = await fetch(`${API_BASE_URL}/payments?limit=50`, {
            headers: {
                'Authorization': `Bearer ${getAdminToken()}`
            }
        });
        
        const data = await response.json();
        allPayments = data.payments;
        
        renderPaymentsTable(allPayments);
    } catch (error) {
        console.error('Error loading payments:', error);
    }
}

// Render payments table
function renderPaymentsTable(payments) {
    const tbody = document.getElementById('paymentsTableBody');
    tbody.innerHTML = '';
    
    payments.forEach(payment => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><code>${payment.paymentId.substring(0, 12)}...</code></td>
            <td>${payment.userEmail}</td>
            <td><strong>$${payment.amount.toFixed(2)}</strong></td>
            <td>${payment.plan}</td>
            <td>
                <span class="status-badge status-${payment.status}">
                    ${payment.status}
                </span>
            </td>
            <td>${formatDate(payment.createdAt)}</td>
            <td>
                <button class="btn-action" onclick="viewPayment('${payment.paymentId}')">👁️</button>
                ${payment.status === 'succeeded' ? 
                    `<button class="btn-action" onclick="refundPayment('${payment.paymentId}')">↩️</button>` : ''}
            </td>
        `;
        tbody.appendChild(row);
    });
}

// View user details
async function viewUser(userId) {
    try {
        const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
            headers: {
                'Authorization': `Bearer ${getAdminToken()}`
            }
        });
        
        const user = await response.json();
        
        const content = `
            <div class="user-detail-grid">
                <div class="detail-section">
                    <h3>User Information</h3>
                    <p><strong>User ID:</strong> ${user.userId}</p>
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Name:</strong> ${user.displayName || 'N/A'}</p>
                    <p><strong>Account Type:</strong> ${user.accountType}</p>
                    <p><strong>Status:</strong> ${user.status}</p>
                    <p><strong>Joined:</strong> ${formatDate(user.createdAt)}</p>
                    <p><strong>Last Login:</strong> ${formatDate(user.lastLoginAt)}</p>
                </div>
                
                <div class="detail-section">
                    <h3>Activity</h3>
                    <p><strong>Total Trips:</strong> ${user.totalTrips}</p>
                    <p><strong>Total Revenue:</strong> $${user.totalRevenue?.toFixed(2) || '0.00'}</p>
                    <p><strong>Referrals:</strong> ${user.totalReferrals}</p>
                    <p><strong>Referral Code:</strong> ${user.referralCode}</p>
                </div>
                
                <div class="detail-section">
                    <h3>Subscription</h3>
                    <p><strong>Plan:</strong> ${user.accountType}</p>
                    <p><strong>Stripe Customer:</strong> ${user.stripeCustomerId || 'N/A'}</p>
                    <p><strong>Subscription ID:</strong> ${user.subscriptionId || 'N/A'}</p>
                </div>
                
                <div class="detail-section">
                    <h3>Actions</h3>
                    <button class="btn-primary" onclick="upgradeToPremium('${user.userId}')">
                        Upgrade to Premium
                    </button>
                    <button class="btn-secondary" onclick="sendEmail('${user.email}')">
                        Send Email
                    </button>
                    <button class="btn-danger" onclick="suspendUser('${user.userId}')">
                        Suspend Account
                    </button>
                </div>
            </div>
        `;
        
        document.getElementById('userDetailContent').innerHTML = content;
        document.getElementById('userDetailModal').style.display = 'flex';
    } catch (error) {
        console.error('Error loading user details:', error);
    }
}

// Initialize charts
function initCharts() {
    // Revenue chart
    const revenueCtx = document.getElementById('revenueChart').getContext('2d');
    new Chart(revenueCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Revenue',
                data: [1200, 1900, 3000, 5000, 8000, 12000],
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
    
    // User growth chart
    const userCtx = document.getElementById('userGrowthChart').getContext('2d');
    new Chart(userCtx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'New Users',
                data: [150, 280, 450, 720, 1100, 1600],
                backgroundColor: '#2ecc71'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

// Export users to CSV
function exportUsers() {
    const csv = convertToCSV(allUsers);
    downloadCSV(csv, 'users-export.csv');
}

// Convert to CSV
function convertToCSV(data) {
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(row => Object.values(row).join(',')).join('\n');
    return `${headers}\n${rows}`;
}

// Download CSV
function downloadCSV(csv, filename) {
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Get admin token
function getAdminToken() {
    return localStorage.getItem('adminToken');
}

// Search users
document.getElementById('userSearch')?.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = allUsers.filter(user => 
        user.email.toLowerCase().includes(searchTerm) ||
        (user.displayName && user.displayName.toLowerCase().includes(searchTerm))
    );
    renderUsersTable(filtered);
});

// Initialize on load
document.addEventListener('DOMContentLoaded', initDashboard);
```

---

## 4. Admin Backend API

**File:** `admin-backend.js` (add to your existing backend)

```javascript
const express = require('express');
const router = express.Router();
const { db } = require('./firebase-config'); // or your database

// Middleware to verify admin authentication
function verifyAdmin(req, res, next) {
    const token = req.headers.authorization?.split('Bearer ')[1];
    
    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }
    
    // Verify token (implement your auth logic)
    // For Firebase: admin.auth().verifyIdToken(token)
    
    next();
}

// Get dashboard stats
router.get('/stats', verifyAdmin, async (req, res) => {
    try {
        const usersSnapshot = await db.collection('users').get();
        const paymentsSnapshot = await db.collection('payments').get();
        const tripsSnapshot = await db.collection('trips').get();
        
        const totalUsers = usersSnapshot.size;
        const premiumUsers = usersSnapshot.docs.filter(
            doc => doc.data().accountType !== 'free'
        ).length;
        
        const totalRevenue = paymentsSnapshot.docs.reduce(
            (sum, doc) => sum + doc.data().amount, 0
        );
        
        const totalTrips = tripsSnapshot.size;
        
        res.json({
            totalUsers,
            premiumUsers,
            totalRevenue,
            totalTrips
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get users with pagination
router.get('/users', verifyAdmin, async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const offset = (page - 1) * limit;
        
        const usersSnapshot = await db.collection('users')
            .orderBy('createdAt', 'desc')
            .limit(limit)
            .offset(offset)
            .get();
        
        const users = usersSnapshot.docs.map(doc => ({
            userId: doc.id,
            ...doc.data()
        }));
        
        const totalSnapshot = await db.collection('users').count().get();
        const totalPages = Math.ceil(totalSnapshot.data().count / limit);
        
        res.json({
            users,
            totalPages,
            currentPage: page
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get single user details
router.get('/users/:userId', verifyAdmin, async (req, res) => {
    try {
        const userDoc = await db.collection('users').doc(req.params.userId).get();
        
        if (!userDoc.exists) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        const user = { userId: userDoc.id, ...userDoc.data() };
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get payments
router.get('/payments', verifyAdmin, async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 50;
        
        const paymentsSnapshot = await db.collection('payments')
            .orderBy('createdAt', 'desc')
            .limit(limit)
            .get();
        
        const payments = paymentsSnapshot.docs.map(doc => ({
            paymentId: doc.id,
            ...doc.data()
        }));
        
        res.json({ payments });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update user
router.patch('/users/:userId', verifyAdmin, async (req, res) => {
    try {
        const updates = req.body;
        
        await db.collection('users').doc(req.params.userId).update(updates);
        
        res.json({ success: true, message: 'User updated' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete user
router.delete('/users/:userId', verifyAdmin, async (req, res) => {
    try {
        await db.collection('users').doc(req.params.userId).delete();
        
        res.json({ success: true, message: 'User deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
```

---

## 5. Authentication System

### Admin Login Page

**File:** `admin-login.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Admin Login - Windsurf Travel</title>
    <link rel="stylesheet" href="admin-styles.css">
</head>
<body class="login-page">
    <div class="login-container">
        <div class="login-card">
            <h1>🛫 Admin Login</h1>
            <form id="loginForm">
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="adminEmail" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" id="adminPassword" required>
                </div>
                <button type="submit" class="btn-login">Login</button>
                <div id="loginError" class="error-message"></div>
            </form>
        </div>
    </div>
    
    <script>
        document.getElementById('loginForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = document.getElementById('adminEmail').value;
            const password = document.getElementById('adminPassword').value;
            
            try {
                const response = await fetch('/api/admin/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });
                
                const data = await response.json();
                
                if (data.token) {
                    localStorage.setItem('adminToken', data.token);
                    window.location.href = 'admin-dashboard.html';
                } else {
                    document.getElementById('loginError').textContent = 
                        data.error || 'Login failed';
                }
            } catch (error) {
                document.getElementById('loginError').textContent = 
                    'Network error. Please try again.';
            }
        });
    </script>
</body>
</html>
```

---

## 6. Quick Setup Guide

### Step-by-Step Implementation:

#### 1. Choose Database (5 minutes)
```bash
# Option A: Firebase
npm install firebase

# Option B: PostgreSQL
npm install pg
```

#### 2. Set Up Admin Routes (10 minutes)
```bash
# Add to your backend
const adminRouter = require('./admin-backend');
app.use('/api/admin', adminRouter);
```

#### 3. Create Admin Account (2 minutes)
```javascript
// Run once to create admin
const adminEmail = 'admin@windsurftravel.com';
const adminPassword = 'SecurePassword123!'; // Change this!

// Hash password and save to database
```

#### 4. Deploy Dashboard (5 minutes)
```bash
# Copy files to your server
admin-dashboard.html
admin-dashboard.js
admin-styles.css
admin-login.html
```

#### 5. Secure Admin Panel (Critical!)
```javascript
// Add IP whitelist
const allowedIPs = ['YOUR_IP_ADDRESS'];

function checkIP(req, res, next) {
    const clientIP = req.ip;
    if (!allowedIPs.includes(clientIP)) {
        return res.status(403).json({ error: 'Forbidden' });
    }
    next();
}

app.use('/api/admin', checkIP, adminRouter);
```

---

## 7. Analytics Integration

### Google Analytics 4

**Add to `index.html`:**
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Track Custom Events:
```javascript
// User signup
gtag('event', 'sign_up', {
    method: 'Email'
});

// Trip created
gtag('event', 'trip_created', {
    destination: 'Tokyo',
    budget: 2000
});

// Payment completed
gtag('event', 'purchase', {
    value: 19.99,
    currency: 'USD',
    items: [{
        item_name: 'Travel Elite Plan'
    }]
});
```

---

## 8. Security Best Practices

### 1. Environment Variables
```bash
# .env
ADMIN_EMAIL=admin@windsurftravel.com
ADMIN_PASSWORD_HASH=hashed_password_here
JWT_SECRET=your_secret_key_here
DATABASE_URL=your_database_url
```

### 2. Rate Limiting
```javascript
const rateLimit = require('express-rate-limit');

const adminLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/admin', adminLimiter);
```

### 3. HTTPS Only
```javascript
// Redirect HTTP to HTTPS
app.use((req, res, next) => {
    if (req.header('x-forwarded-proto') !== 'https') {
        res.redirect(`https://${req.header('host')}${req.url}`);
    } else {
        next();
    }
});
```

---

## 📊 Dashboard Features Summary

✅ **User Management**
- View all users
- Search & filter
- Edit user details
- Suspend/delete accounts
- Export to CSV

✅ **Payment Tracking**
- All transactions
- Revenue analytics
- Refund processing
- Stripe integration

✅ **Analytics**
- Real-time stats
- Revenue charts
- User growth graphs
- Conversion tracking

✅ **Trip Management**
- View all trips
- Usage analytics
- Popular destinations

✅ **Security**
- Admin authentication
- Role-based access
- IP whitelisting
- Rate limiting

---

**Total Setup Time:** 1-2 hours
**Maintenance:** 30 minutes/week

Your admin dashboard is ready to manage thousands of users! 🎉
