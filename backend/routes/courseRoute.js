const express = require('express');
const router = express.Router();
const courseCtrl = require('../controllers/courseController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { authorize } = require('../middleware/roles');

console.log("protect =", protect);
console.log("authorize =", authorize);
console.log("courseCtrl =", courseCtrl);

router.get('/', courseCtrl.getAllCourses);
router.get('/:id', courseCtrl.getCourse);

// instructor creates course
router.post(
  "/",
  protect,
  authorize("instructor"),
  upload.array("files"),
  courseCtrl.createCourse
);

router.put('/:id', protect, authorize('instructor','admin'), courseCtrl.updateCourse);

// learner actions
router.post('/:id/request-access', protect, authorize('learner'), courseCtrl.requestAccess);
router.post('/:id/feedback', protect, authorize('learner'), courseCtrl.addFeedback);

module.exports = router;
