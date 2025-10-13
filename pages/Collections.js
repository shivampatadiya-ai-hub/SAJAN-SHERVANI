import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, useMemo } from 'react';
import { PRODUCTS, CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import Lightbox from '../components/Lightbox';

const Collections = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') {
      return PRODUCTS;
    }
    return PRODUCTS.filter(product => product.category === selectedCategory);
  }, [selectedCategory]);

  const handleImageClick = (imageUrl) => {
    setLightboxImage(imageUrl);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  return (
    _jsxs("div", {
      className: "bg-primary min-h-screen pt-24",
      children: [
        _jsxs("div", {
          className: "container mx-auto px-6 py-12",
          children: [
            _jsxs("header", {
              className: "text-center mb-12",
              children: [
                _jsx("h1", {
                  className: "text-5xl font-serif text-accent font-bold",
                  children: "Our Collections"
                }),
                _jsx("p", {
                  className: "text-gray-400 mt-4 max-w-2xl mx-auto",
                  children: "Explore our curated collections, each piece designed with elegance and crafted to perfection."
                })
              ]
            }),
            _jsx("div", {
              className: "flex flex-wrap justify-center gap-2 md:gap-4 mb-12",
              children: CATEGORIES.map(category => (
                _jsx("button", {
                  onClick: () => setSelectedCategory(category),
                  className: `py-2 px-6 text-sm md:text-base rounded-full font-semibold transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-accent text-primary'
                      : 'bg-primary-dark text-light-cream hover:bg-accent/20 border border-accent/30'
                  }`,
                  children: category
                }, category)
              ))
            }),
            _jsx("div", {
              className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8",
              children: filteredProducts.map(product => (
                _jsx(ProductCard, {
                  product: product,
                  onImageClick: handleImageClick
                }, product.id)
              ))
            })
          ]
        }),
        lightboxImage && _jsx(Lightbox, {
          imageUrl: lightboxImage,
          onClose: closeLightbox
        })
      ]
    })
  );
};

export default Collections;
