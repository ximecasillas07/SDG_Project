/**
 * @fileoverview Vite / React application entry point.
 * Imports Bootstrap styles, Bootstrap Icons, global custom CSS, and mounts the root `<App />`
 * component inside React StrictMode and BrowserRouter.
 *
 * @module main
 * @requires react
 * @requires react-dom/client
 * @requires react-router-dom
 * @requires ./App
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

// import Bootstrap CSS y JS
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'

// import global styles 
import './styles/global.css'

// Mount the React component tree into the root
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </React.StrictMode>,
)
