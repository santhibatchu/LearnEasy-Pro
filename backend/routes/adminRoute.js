const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roles');
const Course = require('../models/Course');
const User = require('../models/User');
const adminCtrl = require('../controllers/adminController')

router.use(protect, authorize('admin'));

// admin CRUD and views
router.get('/users', async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

router.get("/users", protect, authorize("admin"), adminCtrl.getUsers);
router.get("/courses", protect, authorize("admin"), adminCtrl.getCourses);

router.get('/courses', async (req, res) => {
  const courses = await Course.find().populate('instructor', 'name email');
  res.json(courses);
});

router.put("/courses/:id", protect, authorize("admin"), adminCtrl.updateRequestStatus);

module.exports = router;
