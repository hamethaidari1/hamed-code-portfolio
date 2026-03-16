const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');
const pool = require('../config/database');
const axios = require('axios');

const getPayPalToken = async () => {
  const response = await axios.post(
    'https://api-m.sandbox.paypal.com/v1/oauth2/token',
    'grant_type=client_credentials',
    {
      auth: {
        username: process.env.PAYPAL_CLIENT_ID,
        password: process.env.PAYPAL_CLIENT_SECRET
      },
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    }
  );
  return response.data.access_token;
};

router.post('/create-order', verifyToken, 
  async (req, res) => {
    try {
      const { project_id, amount } = req.body;
      const token = await getPayPalToken();
      
      const response = await axios.post(
        'https://api-m.sandbox.paypal.com/v2/checkout/orders',
        {
          intent: 'CAPTURE',
          purchase_units: [{
            amount: {
              currency_code: 'USD',
              value: amount.toString()
            }
          }],
          application_context: {
            brand_name: 'HAMED.CODE',
            return_url: `${process.env.FRONTEND_URL}/payment/success`,
            cancel_url: `${process.env.FRONTEND_URL}/payment/cancel`
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      await pool.query(
        `INSERT INTO orders 
         (user_id, project_id, paypal_order_id, amount, buyer_email) 
         VALUES ($1, $2, $3, $4, $5)`,
        [req.user.id, project_id, 
         response.data.id, amount, req.user.email]
      );
      
      res.json({ orderID: response.data.id });
    } catch (err) {
      console.error('PayPal error:', err.message);
      res.status(500).json({ error: err.message });
    }
});

router.post('/capture-order', verifyToken,
  async (req, res) => {
    try {
      const { orderID } = req.body;
      const token = await getPayPalToken();
      
      const response = await axios.post(
        `https://api-m.sandbox.paypal.com/v2/checkout/orders/${orderID}/capture`,
        {},
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      await pool.query(
        `UPDATE orders SET status = 'completed', paypal_payment_id = $1
         WHERE paypal_order_id = $2`,
        [response.data.id, orderID]
      );
      
      res.json({ 
        success: true, 
        details: response.data 
      });
    } catch (err) {
      console.error('Capture error:', err.message);
      res.status(500).json({ error: err.message });
    }
});

router.get('/my-orders', verifyToken,
  async (req, res) => {
    const result = await pool.query(
      `SELECT o.*, p.title as project_title, 
       p.image_url 
       FROM orders o 
       LEFT JOIN projects p ON o.project_id = p.id 
       WHERE o.user_id = $1 
       ORDER BY o.created_at DESC`,
      [req.user.id]
    );
    res.json({ orders: result.rows });
});

// Admin routes
router.get('/admin/orders', verifyToken, adminOnly,
  async (req, res) => {
    try {
      const result = await pool.query(
        `SELECT o.*, p.title as project_title, u.username, u.email
         FROM orders o
         LEFT JOIN projects p ON o.project_id = p.id
         LEFT JOIN users u ON o.user_id = u.id
         ORDER BY o.created_at DESC`
      );
      res.json({ orders: result.rows });
    } catch (err) {
      console.error('Admin orders error:', err.message);
      res.status(500).json({ error: err.message });
    }
});

module.exports = router;
