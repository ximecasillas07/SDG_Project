/**
 * @fileoverview User Profile page displaying account credentials, editable medical profil settings,
 * current health metrics summary, and full non-account CRUD management for persistent BMI history.
 * 
 * @module pages/Profile
 * @requires react
 * @requires react-router-dom
 * @requires ../context/AuthContext
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Fallback list of all 32 Mexican states used when the backend dropdown request fails.
 *
 * @constant {string[]} MEXICAN_STATES_FALLBACK
 */
const MEXICAN_STATES_FALLBACK = [
    'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche',
    'Chiapas', 'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima',
    'Durango', 'Estado de México', 'Guanajuato', 'Guerrero', 'Hidalgo',
    'Jalisco', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca',
    'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa',
    'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas'
];

/**
 * Valid blood type options.
 *
 * @constant {string[]} BLOOD_TYPES
 */
const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

/**
 * @typedef {Object} BMIHistoryRecord
 * @property {string} _id - MongoDB subdocument identifier.
 * @property {number} heightCm - Height in centimeters.
 * @property {number} weightKg - Weight in kilograms.
 * @property {number} bmi - Calculated Body Mass Index.
 * @property {string} category - WHO qualitative classification.
 * @property {string} [note] - Optional measurement context note.
 * @property {string} recordedAt - ISO timestamp of when the entry was created.
 */

/**
 * Profile component rendering account details, medical summary cards, and an interactive CRUD
 * table to add, view, edit, and delete BMI records.
 * 
 * @returns {JSX.Element} Rendered Profile page.
 */

export default function Profile() {
    const { user, token, updateUser } = useAuth();

    // Profile editing state and global alert banner
    const [isEditing, setIsEditing] = useState(false);
    const [statesList, setStatesList] = useState(MEXICAN_STATES_FALLBACK);
    const [saving, setSaving] = useState(false);
    const [feedback, setFeedback] = useState({ type: '', text: '' });

    // Controlled fields for the editable medical profile form
    const [formData, setFormData] = useState({
        name: user?.name || '',
        bloodType: user?.bloodType || 'O+',
        state: user?.location?.state || '',
        allergies: Array.isArray(user?.allergies) ? user.allergies.join(', ') : ''
    });

    // BMI history CRUD state
    const [bmiHistory, setBmiHistory] = useState([]);
    const [historyLoading, setHistoryLoading] = useState(true);
    const [historySaving, setHistorySaving] = useState(false);
    const [newEntry, setNewEntry] = useState({ weight: '', height: '', note: '' });

    // Editing state for existing BMI records
    const [editingEntryId, setEditingEntryId] = useState(null);
    const [editEntryForm, setEditEntryForm] = useState({ weight: '', height: '', note: '' });

    // Sync profile edit form whenever the authenticated user object changes in context
    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                bloodType: user.bloodType || 'O+',
                state: user.location?.state || '',
                allergies: Array.isArray(user.allergies) ? user.allergies.join(', ') : ''
            });
        }
    }, [user]);

    // Fetch state list from the backend with a local fallback
    useEffect(() => {
        const fetchStates = async () => {
            try {
                const res = await fetch('/api/states/dropdown');
                if (res.ok) {
                    const data = await res.json();
                    if (Array.isArray(data.states) && data.states.length > 0) {
                        setStatesList(data.states.map(s => (typeof s === 'string' ? s : s.name)));
                    }
                }
            } catch {
                // Keep MEXICAN_STATES_FALLBACK if the request fails
            }
        };
        fetchStates();
    }, []);

    // Loads existing BMI history entries for the authenticated user
    useEffect(() => {
        const fetchHistory = async () => {
            const activeToken = token || localStorage.getItem('token');
            if (!activeToken){
                setHistoryLoading(false);
                return;
            }
            setHistoryLoading(true);
            try{
                const res = await fetch('/api/calculator/history', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await res.json();
                if (res.ok && data.success) {
                    setBmiHistory(data.history);
                } else {
                    setFeedback({ type: 'danger', text: data.error || 'Could not load your BMI history.' });
                }
            } catch {
                setFeedback({ type: 'danger', text: 'Could not load your saved BMI history.' });
            } finally {
                setHistoryLoading(false);
            }
        };
        fetchHistory();
    }, [token]);

    // Extract the user's first name for the greeting
    const firstName = user?.name ? user.name.split(' ')[0] : 'User';

    /**
     * Determine the badge color for the BMI category
     *
     * @param {string} category - WHO category label ('Average Weight', 'Obesity', etc.).
     * @returns {string} Bootstrap class string for the category badge.
     */
    const getBadgeClass = (category) => {
        if (!category || category === 'Not calculated') return 'badge bg-secondary px-3 py-2 fs-6';
        if (category === 'Average Weight' || category === 'Normal weight') return 'badge bg-success px-3 py-2 fs-6';
        if (category === 'Underweight' || category === 'Overweight') return 'badge bg-warning text-dark px-3 py-2 fs-6';
        return 'badge bg-danger px-3 py-2 fs-6';
    };

    /**
     * changes to profile edit mode and resets unsaved form values if canceling.
     *
     * @returns {void}
     */
    const handleEditToggle = () => {
        setFeedback({ type: '', text: '' });
        if (isEditing && user) {
            // Restore original values when canceling
            setFormData({
                name: user.name || '',
                bloodType: user.bloodType || 'O+',
                state: user.location?.state || '',
                allergies: Array.isArray(user.allergies) ? user.allergies.join(', ') : ''
            });
        }
        setIsEditing(!isEditing);
    };

    /**
     * Updates profile form fields on input change.
     *
     * @param {React.ChangeEvent<HTMLInputElement|HTMLSelectElement>} e - Input change event.
     * @returns {void}
     */
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    /**
     * Submits updated personal/medical details to `PUT /api/auth/profile` and synchronizes the
     * global AuthContext user object.
     *
     * @param {React.FormEvent<HTMLFormElement>} e - Form submit event.
     * @returns {Promise<void>}
     */
    const handleSaveProfile = async (e) => {
        e.preventDefault();
        setSaving(true);
        setFeedback({ type: '', text: '' });

        try {
            const response = await fetch('/api/auth/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    name: formData.name,
                    bloodType: formData.bloodType,
                    location: { state: formData.state },
                    allergies: formData.allergies
                })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.error || 'Could not update profile.');
            }

            updateUser(data.user);
            setIsEditing(false);
            setFeedback({ type: 'success', text: 'Your profile has been updated successfully.' });
        } catch (err) {
            setFeedback({ type: 'danger', text: err.message || 'Server connection error.' });
        } finally {
            setSaving(false);
        }
    };

    /**
     * Creates a new BMI entry in MongoDB and refreshes both the history table and the user's top
     * summary metrics.
     *
     * @param {React.FormEvent<HTMLFormElement>} e - Form submit event.
     * @returns {Promise<void>}
     */
    const handleAddBmiEntry = async (e) => {
        e.preventDefault();
        setHistorySaving(true);
        setFeedback({ type: '', text: '' });

        try {
            const response = await fetch('/api/calculator/history', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    weight: Number(newEntry.weight),
                    height: Number(newEntry.height),
                    note: newEntry.note
                })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.error || 'Could not add BMI entry.');
            }

            setBmiHistory(data.history);
            if (data.user) updateUser(data.user);
            setNewEntry({ weight: '', height: '', note: '' });
            setFeedback({ type: 'success', text: 'New BMI measurement added to your history.' });
        } catch (err) {
            setFeedback({ type: 'danger', text: err.message || 'Error saving BMI record.' });
        } finally {
            setHistorySaving(false);
        }
    };

    /**
     * Enters inline edit mode for a specific BMI history table row.
     *
     * @param {BMIHistoryRecord} record - Existing BMI history record to edit.
     * @returns {void}
     */
    const handleStartEditEntry = (record) => {
        setFeedback({ type: '', text: '' });
        setEditingEntryId(record._id);
        setEditEntryForm({
            weight: record.weightKg,
            height: record.heightCm,
            note: record.note || ''
        });
    };

    /**
     * Saves edited weight, height, and note for a specific BMI entry and updates recalculated
     * BMI metrics across the UI.
     * 
     * @param {string} entryId - MongoDB subdocument '_id' of the entry being updated.
     * @returns {Promise<void>}
     */
    const handleSaveEditEntry = async (entryId) => {
        setHistorySaving(true);
        setFeedback({ type: '', text: '' });

        try {
            const response = await fetch(`/api/calculator/history/${entryId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    weight: editEntryForm.weight,
                    height: editEntryForm.height,
                    note: editEntryForm.note
                })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.error || 'Could not update BMI entry.');
            }

            setBmiHistory(data.history);
            if (data.user) updateUser(data.user);
            setEditingEntryId(null);
            setFeedback({ type: 'success', text: 'BMI record updated and recalculated.' });
        } catch (err) {
            setFeedback({ type: 'danger', text: err.message || 'Error saving BMI record.' });
        } finally {
            setHistorySaving(false);
        }
    }

    /**
     * Permanently deletes a BMI history record from MongoDB.
     *
     * @param {string} entryId - MongoDB subdocument `_id` of the entry to remove.
     * @returns {Promise<void>}
     */
    const handleDeleteEntry = async (entryId) => {
        setHistorySaving(true);
        setFeedback({ type: '', text: '' });

        try {
            const response = await fetch(`/api/calculator/history/${entryId}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.error || 'Could not delete BMI entry.');
            }

            setBmiHistory(data.history);
            if (data.user) updateUser(data.user);
            if (editingEntryId === entryId) setEditingEntryId(null);
            setFeedback({ type: 'success', text: 'BMI record removed from your history.' });
        } catch (err) {
            setFeedback({ type: 'danger', text: err.message || 'Error saving BMI record.' });
        } finally {
            setHistorySaving(false);
        }
    };

    return (
    <div className="container py-5 flex-grow-1">
        {/* Hero Header Banner */}
        <div
            className="p-4 p-md-4 mb-4 rounded-4 shadow-sm text-white"
            style={{ background: 'linear-gradient(135deg, #164223 0%, #1E592F 45%, #3B8E46 100%)' }}
        >
            <div className="row align-items-center">
                <div className="col-lg-10 mx-auto text-center text-lg-start">
                    <span className="badge rounded-pill bg-white text-dark mb-2 px-3 py-2 fw-semibold">
                        <i className="bi bi-person-badge me-1"></i> User Account & Health Record
                    </span>
                    <h2 className="display-6 fw-bold mb-2 text-white">
                        Welcome Back, <span>{firstName}</span>
                    </h2>
                    <p className="fs-6 mb-0 text-light opacity-90">
                        Review your profile credentials, registered health data, and saved BMI status.
                    </p>
                </div>
            </div>
        </div>

        {/* Dismissible Feedback Alert Banner */}
        {feedback.text && (
            <div className={`alert alert-${feedback.type} alert-dismissible fade show rounded-3 mb-4`} role="alert">
                <i className={`bi ${feedback.type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2`}></i>
                {feedback.text}
                <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={() => setFeedback({ type: '', text: '' })}
                ></button>
            </div>
        )}
        
        {/* Top Two-Column Row: Personal Profile & Health Metrics Summary */}
        <div className="row g-4 mb-4">
            {/* Left Column: Personal Profile */}
            <div className="col-lg-5">
                <div className="card h-100 border-0 shadow-sm rounded-4">
                    <div className="card-body p-4 d-flex flex-column">
                        <div className="d-flex align-items-center justify-content-between mb-3">
                            <div className="d-flex align-items-center">
                                <div
                                    className="bg-success bg-gradient text-white rounded-circle p-3 me-3 d-flex align-items-center justify-content-center"
                                    style={{ width: '50px', height: '50px' }}
                                >
                                    <i className="bi bi-person-circle fs-4"></i>
                                </div>
                                <div>
                                    <h4 className="card-title mb-0">Personal Profile</h4>
                                    <small className="text-muted">Account & Medical Details</small>
                                </div>
                            </div>
                        
                            {!isEditing && (
                                <button
                                    type="button"
                                    className="btn btn-outline-success btn-sm rounded-3 fw-semibold"
                                    onClick={handleEditToggle}
                                >
                                    <i className="bi bi-pencil-square me-1"></i> Edit
                                </button>
                            )}
                        </div>
                        <hr className="my-3" />

                        {!isEditing ? (
                            <ul className="list-group list-group-flush">
                                <li className="list-group-item d-flex justify-content-between align-items-center px-0 py-2 border-0">
                                    <span className="text-secondary"><i className="bi bi-person me-2"></i>Full Name</span>
                                    <strong className="text-dark">{user?.name || 'N/A'}</strong>
                                </li>
                                <li className="list-group-item d-flex justify-content-between align-items-center px-0 py-2 border-0">
                                    <span className="text-secondary"><i className="bi bi-envelope me-2"></i>Email</span>
                                    <span className="fw-semibold text-dark">{user?.email || 'N/A'}</span>
                                </li>
                                <li className="list-group-item d-flex justify-content-between align-items-center px-0 py-2 border-0">
                                    <span className="text-secondary"><i className="bi bi-droplet-fill text-danger me-2"></i>Blood Type</span>
                                    <span className="badge bg-danger px-3 py-2 fs-6">{user?.bloodType || 'N/A'}</span>
                                </li>
                                <li className="list-group-item d-flex justify-content-between align-items-center px-0 py-2 border-0">
                                    <span className="text-secondary"><i className="bi bi-geo-alt me-2"></i>Location</span>
                                    <strong className="text-dark">{user?.location?.state || 'N/A'}</strong>
                                </li>
                                <li className="list-group-item px-0 py-2 border-0">
                                    <span className="text-secondary d-block mb-1"><i className="bi bi-exclamation-triangle me-2"></i>Known Allergies</span>
                                    <span className="badge bg-light text-dark border p-2 w-100 text-start fw-normal fs-6">
                                        {Array.isArray(user?.allergies) && user.allergies.length > 0
                                            ? user.allergies.join(', ')
                                            : 'No known allergies reported'}
                                    </span>
                                </li>
                            </ul>
                        ) : (
                            <form onSubmit={handleSaveProfile} className="d-flex flex-column flex-grow-1">
                                <div className="mb-3">
                                    <label htmlFor="editName" className="form-label">Full Name</label>
                                    <input
                                        id="editName"
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="editEmail" className="form-label">Email <small className="text-muted">(cannot be changed)</small></label>
                                    <input
                                        id="editEmail"
                                        type="email"
                                        className="form-control bg-light"
                                        value={user?.email || ''}
                                        disabled
                                    />
                                </div>

                                <div className="row g-2 mb-3">
                                    <div className="col-sm-5">
                                        <label htmlFor="editBloodType" className="form-label">Blood Type</label>
                                        <select
                                            id="editBloodType"
                                            name="bloodType"
                                            className="form-select"
                                            value={formData.bloodType}
                                            onChange={handleChange}
                                            required
                                        >
                                            {BLOOD_TYPES.map(type => (
                                                <option key={type} value={type}>{type}</option>
                                            ))}
                                        </select>
                                    </div>
                                        
                                    <div className="col-sm-7">
                                        <label htmlFor="editState" className="form-label">State Location</label>
                                        <select
                                            id="editState"
                                            name="state"
                                            className="form-select"
                                            value={formData.state}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select state...</option>
                                            {statesList.map(st => (
                                                <option key={st} value={st}>{st}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                    
                                <div className="mb-3">
                                    <label htmlFor="editAllergies" className="form-label">
                                        Known Allergies <small className="text-muted">(comma-separated)</small>
                                    </label>
                                    <input
                                        id="editAllergies"
                                        type="text"
                                        name="allergies"
                                        className="form-control"
                                        placeholder="e.g., Penicillin, Peanuts"
                                        value={formData.allergies}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="d-flex gap-2 mt-auto pt-2">
                                    <button
                                        type="submit"
                                        className="btn btn-success flex-grow-1 fw-semibold"
                                        disabled={saving}
                                    >
                                        {saving ? 'Saving...' : 'Save Changes'}
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={handleEditToggle}
                                        disabled={saving}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        )}
                </div>
            </div>
        </div>

        {/* Right Column: Health Metrics & BMI */}
        <div className="col-lg-7">
            <div className="card h-100 border-0 shadow-sm rounded-4">
                <div className="card-body p-4 d-flex flex-column">
                    <div className="d-flex align-items-center mb-3">
                        <div
                            className="bg-success bg-gradient text-white rounded-circle p-3 me-3 d-flex align-items-center justify-content-center"
                            style={{ width: '50px', height: '50px' }}
                        >
                            <i className="bi bi-heart-pulse-fill fs-4"></i>
                        </div>
                        <div>
                            <h4 className="card-title mb-0">Health Metrics Summary</h4>
                            <small className="text-muted">Calculated Health & BMI Record</small>
                        </div>
                    </div>
                    <hr className="my-3" />

                    {/* Metrics Summary Grid */}
                    <div className="row g-3 text-center mb-4">
                        <div className="col-6">
                            <div className="p-3 bg-light rounded-3 border">
                                <small className="text-muted d-block text-uppercase fw-semibold">Height</small>
                                <span className="fs-4 fw-bold text-dark">
                                    {user?.height ? `${user.height} cm` : '--'}
                                </span>
                            </div>
                            </div>
                            <div className="col-6">
                                <div className="p-3 bg-light rounded-3 border">
                                    <small className="text-muted d-block text-uppercase fw-semibold">Weight</small>
                                    <span className="fs-4 fw-bold text-dark">
                                        {user?.weight ? `${user.weight} kg` : '--'}
                                    </span>
                                </div>
                            </div>
                            <div className="col-6">
                                <div className="p-3 bg-light rounded-3 border">
                                    <small className="text-muted d-block text-uppercase fw-semibold">Body Mass Index (BMI)</small>
                                    <span className="display-6 fw-bold text-success">
                                        {user?.bmi || '--'}
                                    </span>
                                </div>
                            </div>
                            <div className="col-6">
                                <div className="p-3 bg-light rounded-3 border d-flex flex-column justify-content-center align-items-center h-100">
                                    <small className="text-muted d-block text-uppercase fw-semibold mb-1">BMI Category</small>
                                    <span className={getBadgeClass(user?.bmiCategory)}>
                                        {user?.bmiCategory || 'Not calculated'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Navigation button to recalculate BMI */}
                        <div className="mt-auto text-center pt-2">
                            <Link to="/calculator" className="btn btn-outline-success btn-lg w-100 rounded-3 fw-semibold">
                                <i className="bi bi-calculator me-1"></i> Go to Health Calculator
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Full-Width Section: Persistent Non-Account CRUD (BMI History Log) */}
        <div className="card border-0 shadow-sm rounded-4 mt-4">
            <div className="card-body p-4">
                <div className="d-flex flex-wrap align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                        <div
                            className="bg-success bg-gradient text-white rounded-circle p-3 me-3 d-flex align-items-center justify-content-center"
                            style={{ width: '50px', height: '50px' }}
                        >
                            <i className="bi bi-journal-medical fs-4"></i>
                        </div>
                        <div>
                            <h4 className="card-title mb-0">BMI Tracking History</h4>
                            <small className="text-muted">
                                Add, review, edit, or remove your saved BMI measurements across sessions
                            </small>
                        </div>
                    </div>
                    <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-2 rounded-pill mt-2 mt-sm-0">
                        {bmiHistory.length} {bmiHistory.length === 1 ? 'Record' : 'Records'} Saved
                    </span>
                </div>
                <hr className="my-3" />
                
                {/*Quick Add Measurement Form */}
                <form onSubmit={handleAddBmiEntry} className="row g-2 align-items-end mb-4">
                    <div className="col-sm-6 col-md-3">
                        <label htmlFor="newWeight" className="form-label small fw-semibold text-secondary">
                            Weight (kg)
                        </label>
                        <input
                            id="newWeight"
                            type="number"
                            step="0.1"
                            min="20"
                            max="300"
                            className="form-control"
                            placeholder="e.g., 68.5"
                            value={newEntry.weight}
                            onChange={(e) => setNewEntry(prev => ({ ...prev, weight: e.target.value }))}
                            required
                        />
                    </div>
                    <div className="col-sm-6 col-md-3">
                        <label htmlFor="newHeight" className="form-label small fw-semibold text-secondary">
                            Height (cm or m)
                        </label>
                        <input
                            id="newHeight"
                            type="number"
                            step="0.01"
                            min="0.5"
                            max="250"
                            className="form-control"
                            placeholder="e.g., 170 or 1.70"
                            value={newEntry.height}
                            onChange={(e) => setNewEntry(prev => ({ ...prev, height: e.target.value }))}
                            required
                        />
                    </div>
                    <div className="col-sm-8 col-md-4">
                        <label htmlFor="newNote" className="form-label small fw-semibold text-secondary">
                            Note (optional)
                        </label>
                        <input
                            id="newNote"
                            type="text"
                            maxLength="150"
                            className="form-control"
                            placeholder="e.g., Monthly checkup"
                            value={newEntry.note}
                            onChange={(e) => setNewEntry(prev => ({ ...prev, note: e.target.value }))}
                        />
                    </div>
                    <div className="col-sm-4 col-md-2">
                        <button
                            type="submit"
                            className="btn btn-success w-100 fw-semibold"
                            disabled={historySaving}
                        >
                            <i className="bi bi-plus-circle me-1"></i> Add Entry
                        </button>
                    </div>
                </form>

                {/* Records Table */}
                {historyLoading ? (
                    <div className="text-center text-muted py-4">Loading your BMI records...</div>
                ) : bmiHistory.length === 0 ? (
                    <div className="text-center text-muted py-4 bg-light rounded-3 border">
                        <i className="bi bi-clipboard2-pulse fs-3 d-block mb-2 text-success"></i>
                        No BMI records saved yet. Add an entry above or save a result from the{' '}
                        <Link to="/calculator" className="text-success fw-semibold">BMI Calculator</Link>.
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th>Date</th>
                                    <th>Weight (kg)</th>
                                    <th>Height (cm)</th>
                                    <th>BMI</th>
                                    <th>Category</th>
                                    <th>Note</th>
                                    <th className="text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bmiHistory.map((record) => {
                                    const rowEditing = editingEntryId === record._id;

                                    return (
                                        <tr key={record._id}>
                                            <td className="text-nowrap text-secondary">
                                                {new Date(record.recordedAt).toLocaleDateString()}
                                            </td>

                                            {rowEditing ? (
                                                <>
                                                    <td>
                                                        <input
                                                            type="number"
                                                            step="0.1"
                                                            min="20"
                                                            max="300"
                                                            className="form-control form-control-sm"
                                                            value={editEntryForm.weight}
                                                            onChange={(e) =>
                                                                setEditEntryForm(prev => ({ ...prev, weight: e.target.value }))
                                                            }
                                                        />
                                                    </td>
                                                    <td>
                                                        <input
                                                            type="number"
                                                            step="0.01"
                                                            min="0.5"
                                                            max="250"
                                                            className="form-control form-control-sm"
                                                            value={editEntryForm.height}
                                                            onChange={(e) =>
                                                                setEditEntryForm(prev => ({ ...prev, height: e.target.value }))
                                                            }
                                                        />
                                                    </td>
                                                    <td className="text-muted fst-italic">Auto</td>
                                                    <td className="text-muted fst-italic">Auto</td>
                                                    <td>
                                                        <input
                                                            type="text"
                                                            maxLength="150"
                                                            className="form-control form-control-sm"
                                                            value={editEntryForm.note}
                                                            onChange={(e) =>
                                                                setEditEntryForm(prev => ({ ...prev, note: e.target.value }))
                                                            }
                                                        />
                                                    </td>
                                                    <td className="text-end text-nowrap">
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-success me-1"
                                                            onClick={() => handleSaveEditEntry(record._id)}
                                                            disabled={historySaving}
                                                        >
                                                            Save
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-secondary"
                                                            onClick={() => setEditingEntryId(null)}
                                                            disabled={historySaving}
                                                        >
                                                            Cancel
                                                        </button>
                                                    </td>
                                                </>
                                            ) : (
                                                <>
                                                    <td className="fw-semibold">{record.weightKg} kg</td>
                                                    <td>{record.heightCm} cm</td>
                                                    <td>
                                                        <span className="fw-bold text-success fs-6">{record.bmi}</span>
                                                    </td>
                                                    <td>
                                                        <span className={getBadgeClass(record.category)}>
                                                            {record.category}
                                                        </span>
                                                    </td>
                                                    <td className="text-secondary">
                                                        {record.note || <span className="text-muted">—</span>}
                                                    </td>
                                                    <td className="text-end text-nowrap">
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-success me-1"
                                                            onClick={() => handleStartEditEntry(record)}
                                                            disabled={historySaving}
                                                        >
                                                            <i className="bi bi-pencil me-1"></i> Edit
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() => handleDeleteEntry(record._id)}
                                                            disabled={historySaving}
                                                        >
                                                            <i className="bi bi-trash me-1"></i> Remove
                                                        </button>
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    </div>
    );
}