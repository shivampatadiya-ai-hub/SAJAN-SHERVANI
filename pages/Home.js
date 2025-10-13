import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { Link } from 'react-router-dom';

const Feature = ({ title, description, icon }) => (
  _jsxs("div", {
    className: "text-center p-6 bg-primary-dark/50 rounded-lg border border-accent/20 backdrop-blur-sm transition-all duration-300 hover:border-accent hover:shadow-lg hover:shadow-accent/10",
    children: [
      _jsx("div", {
        className: "text-accent w-12 h-12 mx-auto mb-4",
        children: icon
      }),
      _jsx("h3", {
        className: "text-xl font-semibold mb-2 text-light-cream",
        children: title
      }),
      _jsx("p", {
        className: "text-gray-400",
        children: description
      })
    ]
  })
);

const Home = () => {
  return (
    _jsxs("div", {
      className: "font-sans text-light-cream bg-gradient-to-br from-primary-dark via-primary to-primary",
      children: [
        _jsx("section", {
          className: "min-h-screen flex items-center justify-center text-center relative pt-20",
          children: _jsxs("div", {
            children: [
              _jsx("div", {
                className: "absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22%23d4af37%22%20fill-opacity%3D%220.05%22%20fill-rule%3D%22evenodd%22%3E%3Cpath%20d%3D%22M0%2040L40%200H20L0%2020zM40%2040V20L20%2040z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E')]"
              }),
              _jsxs("div", {
                className: "container mx-auto px-6 z-10",
                children: [
                  _jsx("h1", {
                    className: "text-5xl md:text-7xl font-serif text-accent font-bold leading-tight mb-4 animate-fade-in-down",
                    children: "SAJAN SHERWANI"
                  }),
                  _jsx("p", {
                    className: "text-xl md:text-2xl text-light-cream mb-8 animate-fade-in-up",
                    children: "Where Tradition Meets Elegance"
                  }),
                  _jsx("p", {
                    className: "max-w-2xl mx-auto text-gray-300 mb-10",
                    children: "Discover our exclusive collection of premium ethnic menswear, crafted with passion and precision for the discerning gentleman."
                  }),
                  _jsxs("div", {
                    className: "flex justify-center space-x-4",
                    children: [
                      _jsx(Link, {
                        to: "/collections",
                        className: "bg-accent text-primary font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 shadow-lg",
                        children: "View Collections"
                      }),
                      _jsx(Link, {
                        to: "/contact",
                        className: "bg-transparent border-2 border-accent text-accent font-bold py-3 px-8 rounded-full hover:bg-accent hover:text-primary transition-all duration-300 transform hover:scale-105",
                        children: "Contact Us"
                      })
                    ]
                  })
                ]
              })
            ]
          })
        }),
        _jsx("section", {
          className: "py-20 bg-primary",
          children: _jsxs("div", {
            className: "container mx-auto px-6 text-center",
            children: [
              _jsx("h2", {
                className: "text-4xl font-serif text-accent mb-4",
                children: "Our Products"
              }),
              _jsx("p", {
                className: "text-gray-400 max-w-xl mx-auto mb-10",
                children: "From classic Sherwanis to modern Blazers, we offer a wide range of attire for every occasion."
              }),
              _jsx("div", {
                className: "flex flex-wrap justify-center gap-4 text-lg",
                children: ['Sherwani', 'Indo Western', 'Koti Kurta', 'Jodhpuri', 'Blazer'].map(product => (
                  _jsx("span", {
                    className: "py-2 px-5 bg-primary-dark border border-accent/30 rounded-full",
                    children: product
                  }, product)
                ))
              })
            ]
          })
        }),
        _jsx("section", {
          className: "py-20",
          children: _jsx("div", {
            className: "container mx-auto px-6",
            children: _jsxs("div", {
              className: "grid md:grid-cols-2 lg:grid-cols-4 gap-8",
              children: [
                _jsx(Feature, {
                  title: "Premium Fabrics",
                  description: "We source only the finest materials for ultimate comfort and luxury.",
                  icon: _jsx("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor",
                    className: "w-12 h-12",
                    children: _jsx("path", {
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: 1.5,
                      d: "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.998 15.998 0 011.622-3.385m5.043.025a2.25 2.25 0 012.4-2.245 4.5 4.5 0 00-8.4-2.245c0 .399.078.78.22 1.128zm0 0a15.998 15.998 0 00-3.388 1.62m5.043-.025a15.998 15.998 0 01-1.622 3.385m1.622-3.385a2.25 2.25 0 00-2.4 2.245 4.5 4.5 0 018.4 2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.998 15.998 0 011.622-3.385"
                    })
                  })
                }),
                _jsx(Feature, {
                  title: "Expert Craftsmanship",
                  description: "Our skilled artisans bring decades of experience to every stitch.",
                  icon: _jsx("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor",
                    className: "w-12 h-12",
                    children: _jsx("path", {
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: 1.5,
                      d: "M8.25 3.75H19.5M8.25 6.75H19.5M8.25 9.75H19.5M8.25 12.75H19.5m-1.5-6.75l-6 6m0 0l-6-6m6 6v6.75m6-6l-6 6m0 0l-6-6m6 6v6.75"
                    })
                  })
                }),
                _jsx(Feature, {
                  title: "Custom Tailoring",
                  description: "Perfect fit guaranteed with our bespoke tailoring services.",
                  icon: _jsx("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor",
                    className: "w-12 h-12",
                    children: _jsx("path", {
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: 1.5,
                      d: "M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.527-1.042.42-2.357-.348-3.125a2.484 2.484 0 00-3.48 0c-.768.768-.875 2.083-.348 3.125l2.496 3.03z"
                    })
                  })
                }),
                _jsx(Feature, {
                  title: "Modern & Traditional",
                  description: "A curated blend of timeless designs and contemporary styles.",
                  icon: _jsx("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor",
                    className: "w-12 h-12",
                    children: _jsx("path", {
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: 1.5,
                      d: "M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A11.953 11.953 0 0012 13.5c-2.998 0-5.74 1.1-7.843 2.918m15.686 0A8.959 8.959 0 0021 12c0-.778.099-1.533.284-2.253"
                    })
                  })
                })
              ]
            })
          })
        })
      ]
    })
  );
};

export default Home;
