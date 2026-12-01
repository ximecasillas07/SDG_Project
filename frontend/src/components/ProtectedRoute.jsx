/**
 * @fileoverview Route guard wrapper component that restricts access to
 * authenticated-only pages
 *
 * @module components/ProtectedRoute
 * @requires react
 * @requires react-router-dom
 * @requires ../context/AuthContext
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Checks whether the current user has an active authenticated session.
 * Redirects unauthenticated visitors to `/auth`.
 *
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - Protected child route element(s) to render when authenticated.
 * @returns {JSX.Element} Either the protected children or a redirect to `/auth`.
 */

export default function ProtectedRoute({ children }) {
    const { isAuthenticated } = useAuth();

    // Redirect unauthenticated users to /auth
    if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
    }

    return children;
}