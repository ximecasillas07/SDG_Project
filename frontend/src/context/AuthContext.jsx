
/**
 * @fileoverview React Context and provider managing global user authentication
 * state, JWT persistence in `localStorage`, and session helper methods.
 *
 * @module context/AuthContext
 * @requires react
 */

import React, {createContext, useContext, useState, useEffect, Children} from 'react';

/**
 * React Context instance holding authentication state and actions.
 *
 * @type {React.Context<Object>}
 */
const AuthContext = createContext();

/**
 * Context provider that initializes session state from `localStorage` and
 * exposes `token`, `user`, `isAuthenticated`, `login`, `logout`, and `updateUser`
 * to all descendant components.
 *
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - Child tree wrapped by the provider.
 * @returns {JSX.Element} AuthContext provider element.
 */

export const AuthProvider = ({children}) => {
    const [token, setToken] = useState(() => localStorage.getItem('token') || null);
    const [user, setUser] = useState(() => {
        try {
            if (!localStorage.getItem('token')) {
                localStorage.removeItem('user');
                return null;
            }
            const savedUser = localStorage.getItem('user');
            return savedUser ? JSON.parse(savedUser) : null;
        } catch {
            return null;
        }
    });

    const login = (newToken, userData) => {
        setToken(newToken);
        setUser(userData);
        localStorage.setItem('token', newToken);
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };

    const updateUser = (updateUserData) => {
        setUser(updateUserData);
        localStorage.setItem('user', JSON.stringify(updateUserData));
    };

    return (
        <AuthContext.Provider value={{token, user, login, logout, updateUser, isAuthenticated: !!token}}>
            {children}
        </AuthContext.Provider>
    );
};
/**
 * Custom hook providing convenient access to the authentication context.
 *
 * @returns {{
 *   token: string|null,
 *   user: Object|null,
 *   login: Function,
 *   logout: Function,
 *   updateUser: Function,
 *   isAuthenticated: boolean
 * }} Current authentication context value.
 */
export const useAuth = () => useContext(AuthContext);