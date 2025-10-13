import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// FIX: Added React import to resolve "Cannot find namespace 'React'" error.
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;