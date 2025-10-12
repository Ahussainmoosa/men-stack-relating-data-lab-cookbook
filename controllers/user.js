const express = require('express');
const router = express.Router();
const User = require('../models/user.js'); // make sure your user model exists
const Food = require('../models/food.js');

//routes
router.get('/', async (req, res) => {
  const users = await User.find({});
  res.render('users/index.ejs', { users, user: req.session.user });
});

router.get('/:userId/foods', async (req, res) => {
  const foods = await Food.find({ user: req.params.userId });
  res.render('foods/index.ejs', { foods, userId: req.params.userId });
});

module.exports = router;
