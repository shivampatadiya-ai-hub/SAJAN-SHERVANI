import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ScrollToTop from './components/ScrollToTop';
import Chatbot from './components/Chatbot';

const Home = lazy(() => import('./pages/Home'));
const Collections = lazy(() => import('./pages/Collections'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));

const LoadingFallback: React.FC = () => (
    <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="text-accent text-2xl font-serif">Loading...</div>
    </div>
);

const App: React.FC = () => {
    return (
        <HashRouter>
            <ScrollToTop />
            <Header />
            <main className="bg-primary text-light-cream">
                <Suspense fallback={<LoadingFallback />}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/collections" element={<Collections />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </Suspense>
            </main>
            <Chatbot />
            <FloatingWhatsApp />
            <Footer />
        </HashRouter>
    );
}

export default App;