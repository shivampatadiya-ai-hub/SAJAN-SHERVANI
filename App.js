import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header.js';
import Footer from './components/Footer.js';
import FloatingWhatsApp from './components/FloatingWhatsApp.js';
import ScrollToTop from './components/ScrollToTop.js';
import Chatbot from './components/Chatbot.js';

const Home = lazy(() => import('./pages/Home.js'));
const Collections = lazy(() => import('./pages/Collections.js'));
const About = lazy(() => import('./pages/About.js'));
const Contact = lazy(() => import('./pages/Contact.js'));

const LoadingFallback = () => (
    _jsx("div", {
        className: "min-h-screen bg-primary flex items-center justify-center",
        children: _jsx("div", {
            className: "text-accent text-2xl font-serif",
            children: "Loading..."
        })
    })
);

const App = () => {
    return (
        _jsxs(HashRouter, {
            children: [
                _jsx(ScrollToTop, {}),
                _jsx(Header, {}),
                _jsx("main", {
                    className: "bg-primary text-light-cream",
                    children: _jsx(Suspense, {
                        fallback: _jsx(LoadingFallback, {}),
                        children: _jsxs(Routes, {
                            children: [
                                _jsx(Route, { path: "/", element: _jsx(Home, {}) }),
                                _jsx(Route, { path: "/collections", element: _jsx(Collections, {}) }),
                                _jsx(Route, { path: "/about", element: _jsx(About, {}) }),
                                _jsx(Route, { path: "/contact", element: _jsx(Contact, {}) })
                            ]
                        })
                    })
                }),
                _jsx(Chatbot, {}),
                _jsx(FloatingWhatsApp, {}),
                _jsx(Footer, {})
            ]
        })
    );
}

export default App;