const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Portfolio Application Backend' });
});

// Import routes
const contactRoutes = require('./backend/routes/contactRoutes');
const projectRoutes = require('./backend/routes/projectRoutes');
const qualificationRoutes = require('./backend/routes/qualificationRoutes');
const userRoutes = require('./backend/routes/userRoutes');

// Use routes
app.use('/api/contacts', contactRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/qualifications', qualificationRoutes);
app.use('/api/users', userRoutes);

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/Portfolio')
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.log(err));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});