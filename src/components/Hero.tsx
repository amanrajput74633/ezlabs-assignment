import { useState } from 'react';
import { ArrowDown, X } from 'lucide-react';
import Logo from '../assets/images/Logo.svg';
import Logo1 from '../assets/images/MenuBrush.svg';

function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const menuItems = [
    { name: 'Services', href: '#services' },
    { name: 'Their Stories', href: '#portfolio' },
    { name: 'Our Story', href: '#about' },
    { name: 'Varnan', href: '#hero' },
    { name: "Let's Talk", href: '#contact' }
  ];

  const handleMenuClick = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <>
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-amber-600/30" />

        <div className="absolute top-8 left-8 z-20">
          <img
            src={Logo}
            alt="Varnan Films Logo"
            className="h-12 md:h-15 w-auto"
          />
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="absolute top-8 right-8 z-50 cursor-pointer hover:opacity-80 transition-opacity"
          aria-label="Toggle Menu"
        >
          <img
            src={Logo1}
            alt="Menu"
            className="h-6 md:h-8 w-auto"
          />
        </button>

        <div className="relative z-10 text-center text-white px-4 max-w-5xl">
          <h1 className="text-2xl md:text-4xl font-serif mb-6 leading-tight text-black">
            Varnan is where stories find their voice and form.
          </h1>
          <p className="text-2xl md:text-3xl mb-8 font-light tracking-wide text-black">
            Films · Brands · Art
          </p>
          <p className="text-black text-xl mb-8 max-w-3xl mx-auto">
            Since 2009, we've been telling stories - stories of people, their journeys, and the places that shape them. Some begin in polished boardrooms, others in humble village squares. But every story starts the same way - by listening with intention. We believe it takes trust, patience, and an eye for the unseen to capture what truly matters.
            V don't just tell stories - V honor them.
          </p>
          <button
            onClick={scrollToPortfolio}
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            View Portfolio
          </button>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="text-white w-8 h-8" />
        </div>
      </section>

      <div
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-sm transition-all duration-500 ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
    
        <button
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-8 right-8 text-white hover:text-amber-600 transition-colors"
          aria-label="Close Menu"
        >
          <X className="w-10 h-10" />
        </button>

        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleMenuClick(item.href)}
              className="text-white hover:text-amber-600 text-3xl md:text-5xl font-serif transition-all duration-300 transform hover:scale-110"
              style={{
                animation: isMenuOpen ? `fadeInUp 0.5s ease-out ${index * 0.1}s both` : 'none'
              }}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}

export default Hero;