const express = require('express');
const cors = require('cors');
require("dotenv").config();
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoute');
const courseRoutes = require('./routes/courseRoute');
const adminRoutes = require('./routes/adminRoute');

const app = express();
app.use(cors());
app.use(express.json());

connectDB();
console.log("Loaded MONGO_URI =", process.env.MONGO_URI);

app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/admin', adminRoutes);
app.use("/uploads", express.static("uploads"));


app.get('/', (req, res) => res.send('LearnEase Pro API is running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
