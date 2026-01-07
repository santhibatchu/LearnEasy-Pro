const Course = require('../models/Course');
const Feedback = require('../models/Feedback');

// exports.createCourse = async (req, res) => {
//   try {
//     const files = (req.files || []).map((file) => ({
//   type: file.mimetype.includes("video") ? "video" : "pdf",
//   url: `/uploads/${file.filename}`
// }));


//     const course = await Course.create({
//       ...req.body,
//       instructor: req.user._id,
//       content: files
//     });
//     console.log("USER:", req.user);
// console.log("BODY:", req.body);
// console.log("FILES:", req.files);

//     res.status(201).json(course);
//   } catch (err) {
//     console.error("INSERT ERROR:", err);
//   res.status(500).json({ msg: err.message });
//   }
// };

exports.createCourse = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);
    console.log("USER:", req.user);

    const files = (req.files || []).map((file) => ({
      fileType: file.mimetype.includes("video") ? "video" : "pdf",
      url: `/uploads/${file.filename}`
    }));

    const course = await Course.create({
      title: req.body.title,
      description: req.body.description,
      instructor: req.user._id,
      content: files
    });

    res.status(201).json(course);
  } catch (err) {
    console.error("INSERT ERROR:", err);
    res.status(500).json({ msg: err.message });
  }
};


exports.updateCourse = async (req, res) => {
  try {
    const updated = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

// exports.getAllCourses = async (req, res) => {
//   try {
//     const courses = await Course.find().populate('instructor', 'name email');
//     if (course.learners.includes(req.user._id) === false) {
//   return res.status(403).json({ msg: "Not enrolled for this course" });
// }
//     res.json(courses);
//   } catch (err) {
//     res.status(500).json({ msg: 'Server error' });
//   }
// };

exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate('instructor', 'name email');
    res.json(courses);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('instructor', 'name email');
    res.json(course);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

// learner requests access
exports.requestAccess = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ msg: 'Not found' });
    course.accessRequests.push({ user: req.user._id });
    await course.save();
    res.json({ msg: 'Request submitted' });
  } catch (err) { res.status(500).json({ msg: 'Server error' }); }
};

exports.addFeedback = async (req, res) => {
  try {
    const { rating, comments } = req.body;
    const feedback = await Feedback.create({ course: req.params.id, user: req.user._id, rating, comments });
    // recalc average
    const all = await Feedback.find({ course: req.params.id });
    const avg = all.reduce((a,b)=>a+b.rating,0)/all.length;
    await Course.findByIdAndUpdate(req.params.id, { averageRating: avg });
    res.status(201).json(feedback);
  } catch (err) { res.status(500).json({ msg: 'Server error'}); }
};
