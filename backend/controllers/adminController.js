const User = require("../models/User");
const Course = require("../models/Course");

// Get all users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get all courses
exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate("instructor", "name emailId typeOfUser");
    res.json(courses);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.updateRequestStatus = async (req, res) => {
  try {
    const { userId, status } = req.body;
    const { id: courseId } = req.params;

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ msg: "Course not found" });

    // update request status
    const request = course.accessRequests.find(r => r.user.toString() === userId);
    if (!request) return res.status(404).json({ msg: "Request not found" });

    request.status = status;

    // If approved, add learner
    if (status === "approved") {
      if (!course.learners.includes(userId)) {
        course.learners.push(userId);
      }
    }

    await course.save();

    res.json({ msg: "Status updated successfully" });

  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).json({ msg: err.message });
  }
};