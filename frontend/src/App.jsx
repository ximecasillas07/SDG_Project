/**
 * @fileoverview Root React application component defining the global layou shell (Navbar, main
 * content area, Footer), authentication context provider, and client-side routing table.
 *
 * @module App
 * @requires react
 * @requires react-router-dom
 * @requires ./context/AuthContext
 */

import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Resources from './pages/Resources';
import Calculator from './pages/Calculator';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import Mexico from './pages/Mexico';

/**
 * Wraps the entire application in `AuthProvider` and renders the page with public and protected
 * client-side routes.
 * 
 * @returns {JSX.Element} Root application component.
 */
export default function App() {
  return (
    <AuthProvider>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1">
          <Routes>
            {/* Public application routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/mexico" element={<Mexico />} />

            {/* Authenticated-only route guarded by ProtectedRoute */}
            <Route path="/profile" element={<ProtectedRoute> <Profile /> </ProtectedRoute>}/>
            
            {/* Fallback route redirecting unknown paths to Home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}