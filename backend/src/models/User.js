/**
 * @fileoverview Mongoose schema and model definition for User accounts,
 * health profiles (blood type, allergies), and geographic locations.
 * Handles validation and password comparison methods.
 * 
 * @module models/User
 * @requires mongoose
 * @requires bcryptjs
 */

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

/**
 * Subdocument schema representing a single historical BMI measurement.
 * Stored inside a user's `bmiHistory` array and ordered newest-first by routes.
 *
 * @constant {mongoose.Schema} bmiHistorySchema
 * @property {number} heightCm - Recorded height in centimeters (50–250 cm).
 * @property {number} weightKg - Recorded weight in kilograms (20–300 kg).
 * @property {number} bmi - Calculated Body Mass Index value.
 * @property {string} category - WHO qualitative classification label.
 * @property {string} [note] - Optional context note (max 150 characters).
 * @property {Date} recordedAt - Timestamp indicating when the measurement was logged.
 */

const bmiHistorySchema = new mongoose.Schema({
    heightCm: {
        type: Number,
        required: [true, 'Height in cm is required'],
        min: [50, 'Height must be at least 50 cm'],
        max: [250, 'Height must be realistic ( max 250 cm)']
    },
    weightKg: {
        type: Number,
        required: [true, 'Weight in Kg is required'],
        min: [20, 'Weight must be at least 20 kg'],
        max: [300, 'Weight must be realistic ( max 300 kg)']
    },
    bmi: {
        type: Number,
        required: [true, 'Calculated BMI is required']
    },
    category: {
        type: String,
        required: [true, 'BMI category is required'],
        trim: true
    },
    note: {
        type: String,
        default: '',
        trim: true,
        maxlength: [150, 'Note cannot exceed 150 characters']
    },
    recordedAt: {
        type: Date,
        default: Date.now
    }
});

/**
 * Primary Mongoose schema for registered platform users.
 * Combines authentication credentials, medical profile attributes, Mexican state
 * location, latest health summary metrics, and the embedded `bmiHistory` log.
 *
 * @constant {mongoose.Schema} userSchema
 */

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        match: [/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s'-]{2,50}$/, 'Please enter a valid full name (letters only, 2-50 characters)']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Please fill a valid email address']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters']
    },
    bloodType: {
        type: String,
        required: [true, 'Blood type is required'],
        enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
    },
    allergies: {
        type: [String],
        default: [],
        validate: {
            validator: function (allergiesArray) {
                const allergyRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s'-]{2,30}$/; // Rejects array items containing numbers or gibberish formats
                return allergiesArray.every(allergy => 
                    allergyRegex.test(allergy) && !/(.)\1{3,}/.test(allergy)
                );
            },
            message: 'Allergies should only contain valid words separated by commas, without numbers or random characters.'
        }
    },
    // Geographic location used to personalize Mexican state health resources
    location: {
        state: {
            type: String,
            required: [true, 'State location is required']
        }
    },
    // Latest BMI summary metrics (synced with bmiHistory[0])
    height: {
        type: Number,
        default: null,
        min: [50, 'Height must be at least 50 cm'],
        max: [250, 'Height must be realistic (max 250 cm)']
    },
    weight: {
        type: Number,
        default: null,
        min: [20, 'Weight must be at least 20 kg'],
        max: [300, 'Weight must be realistic (max 300 kg)']
    },
    bmi: {
        type: Number,
        default: null
    },
    bmiCategory: {
        type: String,
        default: 'Not calculated'
    },

    // Chronologically ordered log of BMI calculations
    bmiHistory: {
        type: [bmiHistorySchema],
        default: []
    }
}, {
    // Automatically manages `createdAt` and `updatedAt` timestamps
    timestamps: true
});

/**
 * Pre-save middleware hook.
 * 
 * @note Password hashing is explicitly handled in authRoutes.js prior to instantiation
 * to prevent double-hashing conflicts during user creation.
 * Modern Mongoose async hooks return promises implicitly—do NOT pass or call `next()`.
 */
userSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
    }
    // Reserved for model-level pre-save transformations if needed
});

/**
 * Instance method to compare candidate passwords with the stored hash.
 * Used during user login authentication.
 * 
 * @method matchPassword
 * @param {string} enteredPassword - Plaintext user input password to verify.
 * @returns {Promise<boolean>} True if candidate password matches stored bcrypt hash.
 */
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

/**
 * Compiled Mongoose model for the `users` collection.
 *
 * @type {mongoose.Model}
 */

const User = mongoose.model('User', userSchema);
export default User;