
import React from 'react';
import { Link } from 'react-router-dom';

const Feature: React.FC<{ title: string; description: string; icon: React.ReactNode }> = ({ title, description, icon }) => (
  <div className="text-center p-6 bg-primary-dark/50 rounded-lg border border-accent/20 backdrop-blur-sm transition-all duration-300 hover:border-accent hover:shadow-lg hover:shadow-accent/10">
    <div className="text-accent w-12 h-12 mx-auto mb-4">{icon}</div>
    <h3 className="text-xl font-semibold mb-2 text-light-cream">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
);

const Home: React.FC = () => {
  return (
    <div className="font-sans text-light-cream bg-gradient-to-br from-primary-dark via-primary to-primary">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center text-center relative pt-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22%23d4af37%22%20fill-opacity%3D%220.05%22%20fill-rule%3D%22evenodd%22%3E%3Cpath%20d%3D%22M0%2040L40%200H20L0%2020zM40%2040V20L20%2040z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E')]"></div>
        <div className="container mx-auto px-6 z-10">
          <h1 className="text-5xl md:text-7xl font-serif text-accent font-bold leading-tight mb-4 animate-fade-in-down">
            SAJAN SHERWANI
          </h1>
          <p className="text-xl md:text-2xl text-light-cream mb-8 animate-fade-in-up">
            Where Tradition Meets Elegance
          </p>
          <p className="max-w-2xl mx-auto text-gray-300 mb-10">
            Discover our exclusive collection of premium ethnic menswear, crafted with passion and precision for the discerning gentleman.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/collections" className="bg-accent text-primary font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 shadow-lg">
              View Collections
            </Link>
            <Link to="/contact" className="bg-transparent border-2 border-accent text-accent font-bold py-3 px-8 rounded-full hover:bg-accent hover:text-primary transition-all duration-300 transform hover:scale-105">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif text-accent mb-4">Our Products</h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-10">
            From classic Sherwanis to modern Blazers, we offer a wide range of attire for every occasion.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-lg">
            {['Sherwani', 'Indo Western', 'Koti Kurta', 'Jodhpuri', 'Blazer'].map(product => (
              <span key={product} className="py-2 px-5 bg-primary-dark border border-accent/30 rounded-full">
                {product}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Feature 
              title="Premium Fabrics" 
              description="We source only the finest materials for ultimate comfort and luxury."
              icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-12 h-12"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.998 15.998 0 011.622-3.385m5.043.025a2.25 2.25 0 012.4-2.245 4.5 4.5 0 00-8.4-2.245c0 .399.078.78.22 1.128zm0 0a15.998 15.998 0 00-3.388 1.62m5.043-.025a15.998 15.998 0 01-1.622 3.385m1.622-3.385a2.25 2.25 0 00-2.4 2.245 4.5 4.5 0 018.4 2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.998 15.998 0 011.622-3.385" /></svg>}
            />
            <Feature 
              title="Expert Craftsmanship" 
              description="Our skilled artisans bring decades of experience to every stitch."
              icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-12 h-12"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.25 3.75H19.5M8.25 6.75H19.5M8.25 9.75H19.5M8.25 12.75H19.5m-1.5-6.75l-6 6m0 0l-6-6m6 6v6.75m6-6l-6 6m0 0l-6-6m6 6v6.75" /></svg>}
            />
            <Feature 
              title="Custom Tailoring" 
              description="Perfect fit guaranteed with our bespoke tailoring services."
              icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-12 h-12"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.527-1.042.42-2.357-.348-3.125a2.484 2.484 0 00-3.48 0c-.768.768-.875 2.083-.348 3.125l2.496 3.03z" /></svg>}
            />
             <Feature 
              title="Modern & Traditional" 
              description="A curated blend of timeless designs and contemporary styles."
              icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-12 h-12"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A11.953 11.953 0 0012 13.5c-2.998 0-5.74 1.1-7.843 2.918m15.686 0A8.959 8.959 0 0021 12c0-.778.099-1.533.284-2.253" /></svg>}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
