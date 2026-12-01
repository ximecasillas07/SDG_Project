/**
 * @fileoverview Express router for BMI calculations, WHO classification,
 * and authenticated CRUD endpoints managing each user's persistent BMI history.
 * 
 * @module routes/bmiRoutes
 * @requires express
 * @requires jsonwebtoken
 * @requires ../models/User.js
 */

import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'sdg3_mexico_health_secret_key';

/**
 * @typedef {Object} BMISuccessResponse
 * @property {boolean} success - Transaction state (true).
 * @property {number} bmi - body mass index rounded to one decimal.
 * @property {string} classification - Qualitative diagnosis according to the WHO.
 * @property {string} alertType - Bootstrap semantic class ('info' | 'success' | 'warning' | 'danger').
 * @property {number} pointerPercent - Percentage (0-100) used to position the visual spectrum pointer.
 */

/**
 * @typedef {Object} BMIErrorResponse
 * @property {boolean} success - Transaction state (false).
 * @property {string} error - Descriptive message regarding the reason for the rejection.
 */

/**
 * @typedef {Object} BMICalculationMetrics
 * @property {number} bmi - Calculated BMI rounded to one decimal.
 * @property {string} classification - WHO classification label ('Underweight' | 'Normal weight' | 'Overweight' | 'Obesity').
 * @property {string} alertType
 * @property {number} pointerPercent - Bar pointer (0-100).
 * @property {number} heightCm - Height in centimeters.
 * @property {number} weightKg - Weight in kilograms.
 */

/**
 * Validates raw weight and height inputs (either in meters or centimeters),
 * computes the WHO BMI classification, and calculates the pointer position.
 *
 * @function evaluateBMI
 * @param {number|string} weight - Weight in kilograms (20–300 kg).
 * @param {number|string} height - Height in meters (0.5–2.5 m) or centimeters (50–250 cm).
 * @returns {{ valid: true, metrics: BMICalculationMetrics } | { valid: false, error: string }} Validation result.
 */

const evaluateBMI = (weight, height) => {
    
        if (weight === undefined || height === undefined || weight === '' || height === '') {
        return {
            valid: false,
            error: 'Please provide both weight (kg) and height (m or cm).'
        };
    }

    const numWeight = parseFloat(weight);
    let numHeight = parseFloat(height);

    if (isNaN(numWeight) || isNaN(numHeight) || numWeight <= 0 || numHeight <= 0) {
        return {
            valid: false,
            error: 'Weight and height must be positive numbers greater than 0.'
        };
    }

    // Automatically convert heights entered in centimeters to meters
    if (numHeight > 10) {
        numHeight = numHeight / 100;
    }

    // Enforce realistic anthropometric bounds
    if (numHeight < 0.5 || numHeight > 2.5 || numWeight < 20 || numWeight > 300) {
        return {
            valid: false,
            error: 'Please enter realistic numeric values (20-300 kg, 50-250 cm).'
        };
    }

    const bmi = parseFloat((numWeight / (numHeight * numHeight)).toFixed(1));
    let classification = '';
    let alertType = 'info';
    let pointerPercent = 50;

    // Map BMI to WHO category, Bootstrap color class, and spectrum pointer percentage  
    if (bmi < 18.5) {
        classification = 'Underweight';
        alertType = 'warning';
        pointerPercent = Math.max(5, (bmi / 18.5) * 25);
    }
    else if (bmi < 25) {
        classification = 'Average Weight';
        alertType = 'success';
        pointerPercent = 25 + ((bmi - 18.5) / 6.5) * 30;
    }
    else if (bmi < 30) {
        classification = 'Overweight';
        alertType = 'warning';
        pointerPercent = 55 + ((bmi - 25) / 5) * 25;
    }
    else {
        classification = 'Obesity';
        alertType = 'danger';
        pointerPercent = Math.min(96, 80 + ((bmi - 30) / 10) * 16);
    }

    return {
        valid: true,
        metrics: {
            bmi,
            classification,
            alertType,
            pointerPercent,
            heightCm: Math.round(numHeight * 100 * 10) / 10,
            weightKg: numWeight
        }
    };
}


/**
 * verifies the JWT token form the Authorization header and ataches the user ID to 'req.userId'.
 * 
 * @function requireAuth
 * @param {express.Request} req - Express request object; expects { weight, height } in req.body.
 * @param {express.Response} res - Express response object.
 * @param {express.NextFunction} next - Express next middleware function.
 * @returns {void}
 */

const requireAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({ success: false, error: 'Authentication required. Please log in.' });
        return;
    }

    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.userId = decoded.id || decoded._id;
        next();
    } catch {
        res.status(401).json({ success: false, error: 'Invalid or expired session token.' });
    }

}

/**
 * Synchronizes the user's summary fields (`height`, `weight`, `bmi`, `bmiCategory`) 
 * with the most recent entry in `bmiHistory`.
 * 
 * @function syncLatestSummary
 * @param {import('mongoose').Document} user - Mongoose User document.
 * @returns {void}
 */

const syncLatestSummary = (user) => {
    if(user.bmiHistory.length === 0){
        user.height = null;
        user.weight = null;
        user.bmi = null;
        user.bmiCategory = 'Not calculated';
        return;
    }

    const latest = user.bmiHistory[0];
    user.height = latest.heightCm;
    user.weight = latest.weightKg;
    user.bmi = latest.bmi;
    user.bmiCategory = latest.category;

}

/**
 * Process the calculations of the BMI based on the weight and height.
 * 
 * @name POST /api/calculator/bmi
 * @function
 * @param {express.Request} req - Request object; expects { weight, height } in req.body.
 * @param {express.Response<BMISuccessResponse|BMIErrorResponse>} res - JSON response with BMI metrics.
 */

router.post('/bmi', (req, res) => {
    const evaluation = evaluateBMI(req.body.weight, req.body.height);

    if (!evaluation.valid) {
        return res.status(400).json({
            success: false,
            error: evaluation.error
        });
    }

    const { bmi, classification, alertType, pointerPercent } = evaluation.metrics;

    return res.status(200).json({
        success: true,
        bmi,
        classification,
        alertType,
        pointerPercent
    });
});

/**
 * Retrieve all persisted BMI history entries for the authenticated user, ordered newest first.
 * 
 * @name GET /api/calculator/history
 * @function
 * @param {express.Request} req - Authenticated request with `req.userId`.
 * @param {express.Response} res - JSON response containing `history` array.
 */
router.get('/history', requireAuth, async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('bmiHistory');
        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found.' });
        }

        const validHistory = (user.bmiHistory || []).filter(
            (item) => typeof item.weightKg === 'number' && typeof item.heightCm === 'number'
        );

        return res.status(200).json({ success: true, history: validHistory });
    } catch (err) {
        return res.status(500).json({ success: false, error: 'Failed to retrieve BMI history.' });
    }
});

/**
 * Add a new BMI entry to the authenticated user's existing history and update their latest health summary metrics.
 * 
 * @name POST /api/calculator/history
 * @function
 * @param {express.Request} req - Request body expects `{ weight, height, note? }`.
 * @param {express.Response} res - JSON response with updated `history` and sanitized `user`.
 */
router.post('/history', requireAuth, async (req, res) => {
    try {
        const { weight, height, note = '' } = req.body;
        const evaluation = evaluateBMI(weight, height);

        if (!evaluation.valid) {
            return res.status(400).json({ success: false, error: evaluation.error });
        }

        const { bmi, classification, heightCm, weightKg } = evaluation.metrics;
        const newEntry = {
            heightCm,
            weightKg,
            bmi,
            category: classification,
            note: typeof note === 'string' ? note.trim() : '',
            recordedAt: new Date()
        };

        const updatedUser = await User.findByIdAndUpdate(
            req.userId,
            {
                $push: { bmiHistory: { $each: [newEntry], $position: 0 } },
                $set: {
                    height: heightCm,
                    weight: weightKg,
                    bmi,
                    bmiCategory: classification
                }
            },
            { returnDocument: 'after' }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({ success: false, error: 'User not found.' });
        }

        const userObj = updatedUser.toObject();
        userObj.id = userObj._id;

        return res.status(201).json({
            success: true,
            history: updatedUser.bmiHistory,
            user: userObj
        });
    } catch (err) {
        console.error('Error in POST /api/calculator/history:', err);
        return res.status(400).json({ success: false, error: err.message || 'Could not add BMI record.' });
    }
});

/**
 * Modifies an existing BMI history entry by subdocument `_id`, automatically recalculate BMI and WHO category,
 * and resync summary metrics.
 * 
 * @name PUT /api/calculator/history/:entryId
 * @function
 * @param {express.Request} req - Params `entryId`; body expects `{ weight, height, note? }`.
 * @param {express.Response} res - JSON response with updated `history` and sanitized `user`.
 */
router.put('/history/:entryId', requireAuth, async (req, res) => {
    try {
        const { weight, height, note } = req.body;
        const evaluation = evaluateBMI(weight, height);

        if (!evaluation.valid) {
            return res.status(400).json({ success: false, error: evaluation.error });
        }

        const user = await User.findById(req.userId).select('-password');
        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found.' });
        }

        // Remove any corrupted legacy subdocuments that lack valid weightKg/heightCm
        user.bmiHistory = user.bmiHistory.filter(
            (item) => typeof item.weightKg === 'number' && item.weightKg >= 20 &&
                      typeof item.heightCm === 'number' && item.heightCm >= 50
        );

        const entry = user.bmiHistory.id(req.params.entryId);
        if (!entry) {
            return res.status(404).json({ success: false, error: 'BMI history record not found.' });
        }

        const { bmi, classification, heightCm, weightKg } = evaluation.metrics;

        // Update subdocument fields and recalculate derived BMI metrics
        entry.heightCm = heightCm;
        entry.weightKg = weightKg;
        entry.bmi = bmi;
        entry.category = classification;
        if (note !== undefined) {
            entry.note = typeof note === 'string' ? note.trim() : '';
        }

        syncLatestSummary(user);
        await user.save({ validateModifiedOnly: true });

        const userObj = user.toObject();
        userObj.id = userObj._id;

        return res.status(200).json({
            success: true,
            history: user.bmiHistory,
            user: userObj
        });
    } catch (err) {
        return res.status(400).json({ success: false, error: err.message || 'Could not update BMI record.' });
    }
});

/**
 * Delete a specific BMI entry from `bmiHistory` by subdocument `_id`
 * and resync the user's latest summary metrics.
 * 
 * @name DELETE /api/calculator/history/:entryId
 * @function
 * @param {express.Request} req - Params `entryId` of the record to remove.
 * @param {express.Response} res - JSON response with updated `history` and sanitized `user`.
 */
router.delete('/history/:entryId', requireAuth, async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('-password');
        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found.' });
        }

        // Remove any corrupted legacy subdocuments before saving
        user.bmiHistory = user.bmiHistory.filter(
            (item) => typeof item.weightKg === 'number' && item.weightKg >= 20 &&
                      typeof item.heightCm === 'number' && item.heightCm >= 50
        );

        const entry = user.bmiHistory.id(req.params.entryId);
        if (!entry) {
            return res.status(404).json({ success: false, error: 'BMI history record not found.' });
        }

        user.bmiHistory.pull({ _id: req.params.entryId });
        syncLatestSummary(user);
        await user.save({ validateModifiedOnly: true });

        const userObj = user.toObject();
        userObj.id = userObj._id;

        return res.status(200).json({
            success: true,
            history: user.bmiHistory,
            user: userObj
        });
    } catch (err) {
        return res.status(400).json({ success: false, error: err.message || 'Could not delete BMI record.' });
    }
});

export default router;