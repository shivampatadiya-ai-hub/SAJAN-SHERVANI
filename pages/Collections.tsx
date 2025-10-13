
import React, { useState, useMemo } from 'react';
import { PRODUCTS, CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import Lightbox from '../components/Lightbox';
import { Category } from '../types';

const Collections: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') {
      return PRODUCTS;
    }
    return PRODUCTS.filter(product => product.category === selectedCategory);
  }, [selectedCategory]);

  const handleImageClick = (imageUrl: string) => {
    setLightboxImage(imageUrl);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  return (
    <div className="bg-primary min-h-screen pt-24">
      <div className="container mx-auto px-6 py-12">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-serif text-accent font-bold">Our Collections</h1>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Explore our curated collections, each piece designed with elegance and crafted to perfection.
          </p>
        </header>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`py-2 px-6 text-sm md:text-base rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-accent text-primary'
                  : 'bg-primary-dark text-light-cream hover:bg-accent/20 border border-accent/30'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onImageClick={handleImageClick} />
          ))}
        </div>
      </div>

      {lightboxImage && <Lightbox imageUrl={lightboxImage} onClose={closeLightbox} />}
    </div>
  );
};

export default Collections;
