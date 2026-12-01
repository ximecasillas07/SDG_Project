/**
 * @fileoverview Interactive BMI Calculator page that evaluates user weight and height
 * against WHO classification thresholds, visualizes the result on a color spectrum,
 * and persists calculations to the authenticated user's BMI history log.
 * 
 * @module pages/Calculator
 * @requires react
 * @requires react-router-dom
 * @requires ../context/AuthContext
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/calculator.css';

/**
 * Renders the BMI Calculator form, visual spectrum gauge, and calculation summary.
 * Automatically submits valid results to MongoDB when a user session is active.
 *
 * @returns {JSX.Element} Rendered Calculator page component.
 */
export default function Calculator() {
    // Form input state
    const [weight, setWeight] = useState('');
    const [height, setHeight] = useState('');
    const [note, setNote] = useState('');

    // Calculation response, error handling, loading, and history sync state
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [savedToHistory, setSavedToHistory] = useState(false);

    const { user, token, updateUser } = useAuth();

    /**
     * Submits weight and height to `POST /api/calculator/bmi` for WHO evaluation.
     * If the user is authenticated, also submits the measurement to
     * `POST /api/calculator/history` and updates the global user context.
     *
     * @param {React.FormEvent<HTMLFormElement>} e - Form submit event.
     * @returns {Promise<void>}
     */
    const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSavedToHistory(false);
    setLoading(true);

    try {
        // Request BMI calculation and WHO classification from the backend
        const response = await fetch('/api/calculator/bmi', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                    weight: Number(weight),
                    height: Number(height)
                })
        });

        const data = await response.json();

        if (!data.success) {
        setError(data.error || 'Failed to calculate BMI.');        
        setResult(null);
        setLoading(false);
        return;
        }

        // Store calculated metrics for display and spectrum pointer placement
        setResult(data);

        // Persist entry to MongoDB history if the user is logged in
        if (user && token) {
            try {
                const historyRes = await fetch('/api/calculator/history', {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        weight,
                        height,
                        note: note.trim() || ' '
                    })
                });

                const historyData = await historyRes.json();
                if (historyRes.ok && historyData.success && historyData.user) {
                updateUser(historyData.user);
                setSavedToHistory(true);
                }
            } catch (syncErr) {
                console.warn('Could not save BMI entry to user history:', syncErr);
            }
        }
    } catch (err) {
        setError('Error connecting to the server to calculate BMI. Please try again later.');
        setResult(null);
    } finally {
        setLoading(false);
    }
    };

    return (
    <div className="container py-5">
        <section id="calculator" className="mb-5">
        <h2 className="mb-2 text-success fw-bold">BMI Calculator</h2>
        <p className="text-muted mb-4">
            Enter your weight (kg) and height (m) to calculate your Body Mass Index (BMI)
        </p>

        <div className="row g-4">
            {/* Formulario de entrada */}
            <div className="col-md-6">
            <div className="card border-0 shadow-sm rounded-3">
                <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                    <label htmlFor="weight" className="form-label text-dark fw-semibold">
                        Weight (kg)
                    </label>
                    <input
                        type="number"
                        step="0.1"
                        className="form-control form-control-lg bg-light border-0"
                        id="weight"
                        placeholder="E.g. 68"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        required
                    />
                    </div>

                    <div className="mb-3">
                    <label htmlFor="height" className="form-label text-dark fw-semibold">
                        Height (m)
                    </label>
                    <input
                        type="number"
                        step="0.01"
                        className="form-control form-control-lg bg-light border-0"
                        id="height"
                        placeholder="E.g. 1.70"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        required
                    />
                    </div>

                    {user && (
                    <div className="mb-3">
                        <label htmlFor="bmiNote" className="form-label text-dark fw-semibold">
                        History Note <small className="text-muted fw-normal">(optional)</small>
                        </label>
                        <input
                        type="text"
                        maxLength="150"
                        className="form-control bg-light border-0"
                        id="bmiNote"
                        placeholder="E.g. Morning weigh-in"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        />
                    </div>
                    )}

                    <button
                    type="submit"
                    className="btn btn-primary w-100 py-2 fs-5"
                    disabled={loading}
                    >
                    {loading ? 'Calculating...' : 'Calculate BMI'}
                    </button>
                </form>
                </div>
            </div>
            </div>

            {/* Tarjeta de Resumen y Gráfico de Espectro */}
            <div className="col-md-6">
            <div className="card border-0 shadow-sm rounded-3 h-100">
                <div className="card-body p-4 d-flex flex-column justify-content-between">
                <div>
                    <h4 className="text-success fw-bold mb-4">Calculation Summary</h4>

                    {/* Alerta de Error */}
                    {error && (
                    <div className="alert alert-danger text-center mb-4 py-3 border-0 shadow-sm">
                        {error}
                    </div>
                    )}

                    {/* Alerta de Resultado */}
                    {result && (
                    <div
                        className={`alert alert-${result.alertType || 'info'} text-center mb-4 py-3 border-0 shadow-sm`}
                    >
                        Your BMI is <strong>{result.bmi}</strong> — <strong>{result.classification}</strong>.
                    </div>
                    )}

                    {savedToHistory && (
                    <div className="alert alert-success py-2 px-3 small text-center mb-3">
                        <i className="bi bi-check-circle-fill me-1"></i>
                        Saved to your persistent BMI history.{' '}
                        <Link to="/profile" className="fw-semibold text-success">
                        Manage history in Profile
                        </Link>
                    </div>
                    )}

                    {/* Mensaje por defecto cuando aún no se ha calculado */}
                    {!result && !error && (
                    <div className="alert alert-light text-center text-muted mb-4 py-3 border">
                        Fill out the form and click Calculate to view your results.
                    </div>
                    )}

                    {/* Barra de espectro de color y puntero dinámico */}
                    <div className="mt-4 mb-2">
                    <div className="bmi-spectrum-bar position-relative">
                        <div
                        id="bmi-pointer"
                        className="bmi-pointer"
                        style={{
                            left: `${result ? result.pointerPercent : 50}%`
                        }}
                        ></div>
                    </div>
                    <div
                        className="d-flex justify-content-between text-secondary mt-2"
                        style={{ fontSize: '0.8rem' }}
                    >
                        <span>&lt; 18.5 (Under)</span>
                        <span>18.5-24.9 (Normal)</span>
                        <span>25-29.9 (Over)</span>
                        <span>&gt; 30 (Obese)</span>
                    </div>
                    </div>
                </div>

                </div>
            </div>
            </div>
        </div>
        </section>
    </div>
    );
}