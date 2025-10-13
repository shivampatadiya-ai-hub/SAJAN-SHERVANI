
import React from 'react';

interface LightboxProps {
  imageUrl: string;
  onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ imageUrl, onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div className="relative max-w-3xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        <img src={imageUrl} alt="Enlarged product view" className="rounded-lg object-contain max-h-[90vh]" />
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 bg-accent text-primary rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold hover:bg-yellow-400 transition-colors duration-300"
          aria-label="Close image viewer"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default Lightbox;
