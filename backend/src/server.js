const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./utils/db');
const { initRedis } = require('./services/cacheService');

dotenv.config();
connectDB();
initRedis(); // Start Redis (gracefully falls back if not available)

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/policies', require('./routes/policies'));
app.use('/api/resources', require('./routes/resources'));
app.use('/api/attributes', require('./routes/attributes'));
app.use('/api/access', require('./routes/access'));
app.use('/api/audit', require('./routes/audit'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/cache', require('./routes/cache'));
app.use('/api/requests', require('./routes/request'));

app.get('/', (req, res) => res.json({ message: 'ABAC System API Running' }));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
