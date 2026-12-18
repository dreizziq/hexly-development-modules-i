const express = require('express');
const { Gift, User, Order } = require('../models');
const { optionalAuth, requireAuth } = require('../middlewares/auth');

const router = express.Router();
const pageAuth=(req,res,next)=>optionalAuth(req,res,()=>req.userId?next():res.redirect('/login'));

router.get('/', optionalAuth, async (req, res) => {
  res.render('index', { userId: req.userId || null });
});

router.get('/login', (req, res) => res.render('login'));
router.get('/register', (req, res) => res.render('register'));

router.get('/gifts', optionalAuth, async (req, res) => {
  const gifts = await Gift.findAll();
  let userPoints = 0;
  if (req.userId) {
    const user = await User.findByPk(req.userId);
    userPoints = user ? user.points : 0;
  }
  res.render('gifts', { gifts, userPoints, loggedIn: !!req.userId });
});

router.get('/profile', pageAuth, async (req, res) => {
  const user = await User.findByPk(req.userId);
  if (!user) return res.redirect('/login');
  res.render('profile', { user });
});

router.get('/orders', pageAuth, async (req, res) => {
  const orders = await Order.findAll({
    where: { userId: req.userId },
    include: [Gift],
    order: [['createdAt', 'DESC']],
  });
  res.render('orders', { orders });
});

module.exports = router;
