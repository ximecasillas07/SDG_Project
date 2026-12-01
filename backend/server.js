/**
 * @fileoverview Main express server for the Mexico Health Portal (ODS 3).
 * configures the global middlewares, serves static frontend files
 * and links the REST API routers.
 *
 * @module server
 * @requires express
 * @requires path
 * @requires url
 * @requires cors
 */

import dotenv from 'dotenv';
dotenv.config(); // Loads environmental variables from .env file

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';

import statesRoutes from './src/routes/stateRoutes.js';
import bmiRoutes from './src/routes/bmiRoutes.js';
import authRoutes from './src/routes/authRoutes.js';
import { connectDB } from './src/config/db.js';

const app = express();

// Resolve __filename and __dirname equivalents for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Connect to MongoDB
connectDB();

// Enable Cross-Origin Resource Sharing (CORS) 
app.use(cors());

// Parse incoming request 
app.use(express.json());

// Parses URL-encoded data from traditional forms 
app.use(express.urlencoded({ extended: true }));

// Static file server for the user interface (HTML, CSS, JS, images) 
app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')));

// Endpoints for consulting health for the 32 states 
app.use('/api/states', statesRoutes);

// Endpoints for BMI 
app.use('/api/calculator', bmiRoutes);

// Endpoints for authentication 
app.use('/api/auth', authRoutes);

/**
 * a catch for redirecting every unknown route to the client's index.
 * 
 * @name GET /*
 * @function
 * @param {express.Request} req - Express HTTP request object.
 * @param {express.Response} res - Express HTTP response object.
 */
app.get('{/*path}', (req, res) => {
    if (req.path.startsWith('/api/')) {
        return res.status(404).json({ success: false, error: 'API route not found' });
    }
    res.sendFile(path.join(__dirname, '..', 'frontend', 'dist', 'index.html'));
});

// Start HTTP server bound to all network interfaces
const PORT = process.env.PORT || 3000;
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server is running on port ${PORT}`);
    });