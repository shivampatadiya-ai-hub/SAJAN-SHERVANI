
import React from 'react';

const InfoSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-12">
        <h2 className="text-4xl font-serif text-accent mb-6 relative inline-block">
            {title}
            <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent"></span>
        </h2>
        <div className="text-gray-300 leading-relaxed space-y-4">
            {children}
        </div>
    </div>
);

const WhyChooseUsItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-start">
        <svg className="w-6 h-6 text-accent mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
        <span>{children}</span>
    </li>
);

const About: React.FC = () => {
    return (
        <div className="bg-gradient-to-b from-primary to-primary-dark min-h-screen pt-32 pb-20">
            <div className="container mx-auto px-6 max-w-4xl text-light-cream">
                <header className="text-center mb-16">
                    <h1 className="text-6xl font-serif text-accent font-bold">About SAJAN SHERWANI</h1>
                    <p className="text-lg text-gray-400 mt-4">Crafting Elegance, Weaving Traditions</p>
                </header>
                
                <InfoSection title="Our Story">
                    <p>
                        Born from a passion for timeless Indian craftsmanship, SAJAN SHERWANI has been a beacon of ethnic menswear for over two decades. We began as a small boutique with a grand vision: to provide gentlemen with attire that is not just worn, but experienced.
                    </p>
                    <p>
                        Our journey is one of dedication to quality and an unwavering commitment to our heritage. We blend traditional techniques with contemporary aesthetics to create pieces that are both classic and relevant, ensuring every client looks and feels their absolute best.
                    </p>
                </InfoSection>

                <InfoSection title="Why Choose Us?">
                    <ul className="space-y-4 text-lg">
                        <WhyChooseUsItem>
                            <strong>Decades of Experience:</strong> A rich legacy in creating high-quality ethnic menswear.
                        </WhyChooseUsItem>
                        <WhyChooseUsItem>
                            <strong>Premium Fabric Selection:</strong> We meticulously source the finest materials from across the country.
                        </WhyChooseUsItem>
                        <WhyChooseUsItem>
                            <strong>Expert Tailoring Team:</strong> Our master tailors ensure an impeccable fit and finish for every garment.
                        </WhyChooseUsItem>
                        <WhyChooseUsItem>
                            <strong>Personalized Custom Fitting:</strong> A bespoke service to create an outfit that is uniquely yours.
                        </WhyChooseUsItem>
                        <WhyChooseUsItem>
                            <strong>Competitive & Transparent Pricing:</strong> Luxury and quality offered at an exceptional value.
                        </WhyChooseUsItem>
                    </ul>
                </InfoSection>

                <InfoSection title="Our Mission">
                    <p className="text-xl italic text-gray-300 border-l-4 border-accent pl-6">
                        "To be the definitive destination for premium ethnic menswear, where every garment is a masterpiece of quality, style, and tradition. We strive to make every customer's special occasion truly unforgettable through our exceptional products and personalized service."
                    </p>
                </InfoSection>

            </div>
        </div>
    );
};

export default About;
