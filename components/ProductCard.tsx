
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onImageClick: (imageUrl: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onImageClick }) => {
  return (
    <div 
      className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer border-2 border-transparent hover:border-accent transition-all duration-300"
      onClick={() => onImageClick(product.imageUrl)}
    >
      <img
        src={product.imageUrl}
        alt={product.category}
        className="w-full h-full object-cover aspect-[3/4] transition-transform duration-500 ease-in-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-500 flex items-center justify-center">
        <div className="text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform group-hover:translate-y-0 translate-y-4">
          <p className="text-white text-xl font-semibold mb-4">{product.category}</p>
          <a
            href={`https://wa.me/917874965120?text=Hello%2C%20I'm%20interested%20in%20product%20ID%3A%20${product.id}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="bg-accent text-primary font-bold py-2 px-6 rounded-full hover:bg-yellow-400 transition-colors duration-300"
          >
            Inquire on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
