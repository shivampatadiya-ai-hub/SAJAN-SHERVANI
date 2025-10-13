
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Collections', path: '/collections' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    _jsxs("header", {
      className: "bg-primary/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-50 shadow-lg shadow-accent/10",
      children: [
        _jsxs("div", {
          className: "container mx-auto px-6 py-4 flex justify-between items-center",
          children: [
            _jsx(NavLink, {
              to: "/",
              className: "text-2xl font-serif text-accent font-bold tracking-wider",
              children: "SAJAN SHERWANI"
            }),
            _jsx("nav", {
              className: "hidden md:flex items-center space-x-8",
              children: NAV_LINKS.map((link) => (
                _jsxs(NavLink, {
                  to: link.path,
                  className: ({ isActive }) =>
                    `text-light-cream hover:text-accent transition-colors duration-300 relative group ${isActive ? 'text-accent' : ''}`,
                  children: [
                    link.name,
                    _jsx("span", {
                      className: "absolute bottom-0 left-0 w-full h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"
                    })
                  ]
                }, link.name)
              ))
            }),
            _jsx("div", {
              className: "md:hidden",
              children: _jsx("button", {
                onClick: () => setIsMenuOpen(!isMenuOpen),
                className: "text-light-cream focus:outline-none",
                children: _jsx("svg", {
                  className: "w-6 h-6",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  xmlns: "http://www.w3.org/2000/svg",
                  children: _jsx("path", {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: "2",
                    d: isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"
                  })
                })
              })
            })
          ]
        }),
        isMenuOpen && (
          _jsx("div", {
            className: "md:hidden bg-primary/95 backdrop-blur-sm",
            children: _jsx("nav", {
              className: "flex flex-col items-center space-y-4 py-4",
              children: NAV_LINKS.map((link) => (
                _jsx(NavLink, {
                  to: link.path,
                  onClick: () => setIsMenuOpen(false),
                  className: ({ isActive }) =>
                    `text-lg text-light-cream hover:text-accent transition-colors duration-300 ${isActive ? 'text-accent font-semibold' : ''}`,
                  children: link.name
                }, link.name)
              ))
            })
          })
        )
      ]
    })
  );
};

export default Header;