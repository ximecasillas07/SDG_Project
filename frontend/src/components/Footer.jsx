/**
 * @fileoverview Persistent global footer component displayed at the bottom
 * of all application pages.
 *
 * @module components/Footer
 * @requires react
 */

import React from 'react';

/**
 * Renders the sites footer.
 *
 * @returns {JSX.Element} Rendered footer element.
 */

export default function Footer() {
    return (
    <footer className="py-3 bg-dark text-light mt-auto">
        <div className="container text-center">
        <small>&copy; 2026 Health Portal Mexico - Inspired by SDG 3</small>
        </div>
    </footer>
    );
}