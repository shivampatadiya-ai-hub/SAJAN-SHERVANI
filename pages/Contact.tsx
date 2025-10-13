import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="bg-primary min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6">
        <header className="text-center mb-16">
          <h1 className="text-6xl font-serif text-accent font-bold">Get In Touch</h1>
          <p className="text-lg text-gray-400 mt-4">We would love to hear from you. Reach out for inquiries, appointments, or custom orders.</p>
        </header>

        <div className="max-w-2xl mx-auto">
          {/* Contact Info */}
          <div className="bg-primary-dark p-8 rounded-lg border border-accent/20">
            <h3 className="text-2xl font-semibold text-accent mb-4">Contact Information</h3>
            <ul className="space-y-3 text-light-cream">
              <li className="flex items-center"><span className="text-accent mr-3 text-xl">📞</span><a href="tel:+917874965120" className="hover:text-accent">+91 78749 65120</a></li>
              <li className="flex items-center"><span className="text-accent mr-3 text-xl">📱</span><a href="https://wa.me/917874965120" className="hover:text-accent">WhatsApp Us</a></li>
              <li className="flex items-center"><span className="text-accent mr-3 text-xl">✉️</span><a href="mailto:akparmar7874@gmail.com" className="hover:text-accent">akparmar7874@gmail.com</a></li>
              <li className="flex items-start">
                <span className="text-accent mr-3 text-xl mt-1 flex-shrink-0">📍</span>
                <a 
                  href="https://maps.app.goo.gl/XvJmomWWeysHyLm38" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-accent transition-colors duration-300"
                >
                  Sajan sherwani, Varachha Main Rd, Anjana Society, Adarsh Society, Ram Nagar, Hirabaugh, Surat, Gujarat 395006
                </a>
              </li>
              <li className="flex items-center"><span className="text-accent mr-3 text-xl">⏰</span><span>Mon - Sat: 11:00 AM - 9:00 PM</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;