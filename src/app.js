const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const bfhlRoutes = require('./routes/bfhlRoutes');
const healthRoutes = require('./routes/healthRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/bfhl', bfhlRoutes);
app.use('/health', healthRoutes);

// Global Error Handler
app.use(errorHandler);

module.exports = app;
