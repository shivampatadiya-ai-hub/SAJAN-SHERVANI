import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';

const InfoSection = ({ title, children }) => (
    _jsxs("div", {
        className: "mb-12",
        children: [
            _jsxs("h2", {
                className: "text-4xl font-serif text-accent mb-6 relative inline-block",
                children: [
                    title,
                    _jsx("span", {
                        className: "absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent"
                    })
                ]
            }),
            _jsx("div", {
                className: "text-gray-300 leading-relaxed space-y-4",
                children: children
            })
        ]
    })
);

const WhyChooseUsItem = ({ children }) => (
    _jsxs("li", {
        className: "flex items-start",
        children: [
            _jsx("svg", {
                className: "w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
                children: _jsx("path", {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: "2",
                    d: "M5 13l4 4L19 7"
                })
            }),
            _jsx("span", {
                children: children
            })
        ]
    })
);

const About = () => {
    return (
        _jsx("div", {
            className: "bg-gradient-to-b from-primary to-primary-dark min-h-screen pt-32 pb-20",
            children: _jsxs("div", {
                className: "container mx-auto px-6 max-w-4xl text-light-cream",
                children: [
                    _jsxs("header", {
                        className: "text-center mb-16",
                        children: [
                            _jsx("h1", {
                                className: "text-6xl font-serif text-accent font-bold",
                                children: "About SAJAN SHERWANI"
                            }),
                            _jsx("p", {
                                className: "text-lg text-gray-400 mt-4",
                                children: "Crafting Elegance, Weaving Traditions"
                            })
                        ]
                    }),
                    _jsx(InfoSection, {
                        title: "Our Story",
                        children: _jsxs(React.Fragment, {
                            children: [
                                _jsx("p", {
                                    children: "Born from a passion for timeless Indian craftsmanship, SAJAN SHERWANI has been a beacon of ethnic menswear for over two decades. We began as a small boutique with a grand vision: to provide gentlemen with attire that is not just worn, but experienced."
                                }),
                                _jsx("p", {
                                    children: "Our journey is one of dedication to quality and an unwavering commitment to our heritage. We blend traditional techniques with contemporary aesthetics to create pieces that are both classic and relevant, ensuring every client looks and feels their absolute best."
                                })
                            ]
                        })
                    }),
                    _jsx(InfoSection, {
                        title: "Why Choose Us?",
                        children: _jsxs("ul", {
                            className: "space-y-4 text-lg",
                            children: [
                                _jsx(WhyChooseUsItem, {
                                    children: _jsxs("strong", {
                                        children: [
                                            "Decades of Experience:",
                                            " A rich legacy in creating high-quality ethnic menswear."
                                        ]
                                    })
                                }),
                                _jsx(WhyChooseUsItem, {
                                    children: _jsx("strong", {
                                        children: "Premium Fabric Selection: We meticulously source the finest materials from across the country."
                                    })
                                }),
                                _jsx(WhyChooseUsItem, {
                                    children: _jsx("strong", {
                                        children: "Expert Tailoring Team: Our master tailors ensure an impeccable fit and finish for every garment."
                                    })
                                }),
                                _jsx(WhyChooseUsItem, {
                                    children: _jsx("strong", {
                                        children: "Personalized Custom Fitting: A bespoke service to create an outfit that is uniquely yours."
                                    })
                                }),
                                _jsx(WhyChooseUsItem, {
                                    children: _jsx("strong", {
                                        children: "Competitive & Transparent Pricing: Luxury and quality offered at an exceptional value."
                                    })
                                })
                            ]
                        })
                    }),
                    _jsx(InfoSection, {
                        title: "Our Mission",
                        children: _jsx("p", {
                            className: "text-xl italic text-gray-300 border-l-4 border-accent pl-6",
                            children: "\"To be the definitive destination for premium ethnic menswear, where every garment is a masterpiece of quality, style, and tradition. We strive to make every customer's special occasion truly unforgettable through our exceptional products and personalized service.\""
                        })
                    })
                ]
            })
        })
    );
};

export default About;
