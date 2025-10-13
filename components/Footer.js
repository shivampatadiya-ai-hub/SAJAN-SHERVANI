
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { Link } from 'react-router-dom';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Collections', path: '/collections' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const SocialIcon = ({ href, children }) => (
  _jsx("a", {
    href: href,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "text-light-cream hover:text-accent transition-transform duration-300 hover:scale-110",
    children: children
  })
);

const Footer = () => {
  return (
    _jsxs("footer", {
      className: "bg-primary-dark border-t border-accent/20 text-light-cream py-12",
      children: [
        _jsxs("div", {
          className: "container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left",
          children: [
            _jsxs("div", {
              children: [
                _jsx("h3", {
                  className: "text-xl font-serif text-accent font-bold mb-4",
                  children: "SAJAN SHERWANI"
                }),
                _jsx("p", {
                  className: "text-sm text-gray-400",
                  children: "Premium ethnic menswear for the modern gentleman. Experience tradition and elegance combined."
                })
              ]
            }),
            _jsxs("div", {
              children: [
                _jsx("h4", {
                  className: "text-lg font-semibold mb-4 text-accent/80",
                  children: "Quick Links"
                }),
                _jsx("ul", {
                  className: "space-y-2",
                  children: NAV_LINKS.map(link => (
                    _jsx("li", {
                      children: _jsx(Link, {
                        to: link.path,
                        className: "hover:text-accent transition-colors duration-300",
                        children: link.name
                      })
                    }, link.name)
                  ))
                })
              ]
            }),
            _jsxs("div", {
              children: [
                _jsx("h4", {
                  className: "text-lg font-semibold mb-4 text-accent/80",
                  children: "Contact Us"
                }),
                _jsxs("ul", {
                  className: "space-y-2",
                  children: [
                    _jsx("li", {
                      children: _jsx("a", {
                        href: "tel:+917874965120",
                        className: "hover:text-accent transition-colors duration-300",
                        children: "+91 78749 65120"
                      })
                    }),
                    _jsx("li", {
                      children: _jsx("a", {
                        href: "mailto:akparmar7874@gmail.com",
                        className: "hover:text-accent transition-colors duration-300",
                        children: "akparmar7874@gmail.com"
                      })
                    }),
                    _jsx("li", {
                      children: "Varachha Main Rd, Hirabaugh, Surat, Gujarat 395006"
                    })
                  ]
                }),
                _jsxs("div", {
                  className: "flex justify-center md:justify-start space-x-6 mt-6",
                  children: [
                    _jsx(SocialIcon, {
                      href: "https://www.instagram.com/sajan.sherwani.designer/?__d=11",
                      children: _jsx("svg", {
                        className: "w-6 h-6",
                        fill: "currentColor",
                        viewBox: "0 0 24 24",
                        children: _jsx("path", {
                          d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.644-.07 4.85-.07zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.688.073-4.947s-.014-3.667-.072-4.947c-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"
                        })
                      })
                    }),
                    _jsx(SocialIcon, {
                      href: "https://wa.me/917874965120",
                      children: _jsx("svg", {
                        className: "w-6 h-6",
                        fill: "currentColor",
                        viewBox: "0 0 24 24",
                        children: _jsx("path", {
                          d: "M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.956-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01s-.521.074-.792.372c-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"
                        })
                      })
                    })
                  ]
                })
              ]
            })
          ]
        }),
        _jsx("div", {
          className: "text-center text-gray-500 text-sm mt-8 pt-8 border-t border-accent/10",
          children: ["\xA9 ", new Date().getFullYear(), " SAJAN SHERWANI. All Rights Reserved."]
        })
      ]
    })
  );
};

export default Footer;