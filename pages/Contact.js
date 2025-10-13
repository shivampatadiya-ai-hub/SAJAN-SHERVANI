import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';

const Contact = () => {
  return (
    _jsx("div", {
      className: "bg-primary min-h-screen pt-32 pb-20",
      children: _jsxs("div", {
        className: "container mx-auto px-6",
        children: [
          _jsxs("header", {
            className: "text-center mb-16",
            children: [
              _jsx("h1", {
                className: "text-6xl font-serif text-accent font-bold",
                children: "Get In Touch"
              }),
              _jsx("p", {
                className: "text-lg text-gray-400 mt-4",
                children: "We would love to hear from you. Reach out for inquiries, appointments, or custom orders."
              })
            ]
          }),
          _jsx("div", {
            className: "max-w-2xl mx-auto",
            children: _jsxs("div", {
              className: "bg-primary-dark p-8 rounded-lg border border-accent/20",
              children: [
                _jsx("h3", {
                  className: "text-2xl font-semibold text-accent mb-4",
                  children: "Contact Information"
                }),
                _jsxs("ul", {
                  className: "space-y-3 text-light-cream",
                  children: [
                    _jsxs("li", {
                      className: "flex items-center",
                      children: [
                        _jsx("span", {
                          className: "text-accent mr-3 text-xl",
                          children: "\uD83D\uDCDE"
                        }),
                        _jsx("a", {
                          href: "tel:+917874965120",
                          className: "hover:text-accent",
                          children: "+91 78749 65120"
                        })
                      ]
                    }),
                    _jsxs("li", {
                      className: "flex items-center",
                      children: [
                        _jsx("span", {
                          className: "text-accent mr-3 text-xl",
                          children: "\uD83D\uDCF1"
                        }),
                        _jsx("a", {
                          href: "https://wa.me/917874965120",
                          className: "hover:text-accent",
                          children: "WhatsApp Us"
                        })
                      ]
                    }),
                    _jsxs("li", {
                      className: "flex items-center",
                      children: [
                        _jsx("span", {
                          className: "text-accent mr-3 text-xl",
                          children: "\u2709\uFE0F"
                        }),
                        _jsx("a", {
                          href: "mailto:akparmar7874@gmail.com",
                          className: "hover:text-accent",
                          children: "akparmar7874@gmail.com"
                        })
                      ]
                    }),
                    _jsxs("li", {
                      className: "flex items-start",
                      children: [
                        _jsx("span", {
                          className: "text-accent mr-3 text-xl mt-1 flex-shrink-0",
                          children: "\uD83D\uDCCD"
                        }),
                        _jsx("a", {
                          href: "https://maps.app.goo.gl/XvJmomWWeysHyLm38",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "hover:text-accent transition-colors duration-300",
                          children: "Sajan sherwani, Varachha Main Rd, Anjana Society, Adarsh Society, Ram Nagar, Hirabaugh, Surat, Gujarat 395006"
                        })
                      ]
                    }),
                    _jsxs("li", {
                      className: "flex items-center",
                      children: [
                        _jsx("span", {
                          className: "text-accent mr-3 text-xl",
                          children: "\u23F0"
                        }),
                        _jsx("span", {
                          children: "Mon - Sat: 11:00 AM - 9:00 PM"
                        })
                      ]
                    })
                  ]
                })
              ]
            })
          })
        ]
      })
    })
  );
};

export default Contact;
