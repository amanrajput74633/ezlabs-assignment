import { Film } from 'lucide-react';

function Footer() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Film className="w-8 h-8 text-amber-600" />
              <h3 className="text-2xl font-bold">Varnan Films</h3>
            </div>
            <p className="text-stone-400 leading-relaxed">
              Where stories find their voice and form. Creating compelling narratives through films, brands, and art.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <button
                onClick={() => scrollToSection('services')}
                className="text-stone-400 hover:text-amber-500 transition-colors text-left"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('portfolio')}
                className="text-stone-400 hover:text-amber-500 transition-colors text-left"
              >
                Portfolio
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-stone-400 hover:text-amber-500 transition-colors text-left"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-stone-400 hover:text-amber-500 transition-colors text-left"
              >
                Contact
              </button>
            </nav>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Connect</h4>
            <p className="text-stone-400">
              Let's bring your vision to life. Reach out through our contact form and start your creative journey with us.
            </p>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 text-center">
          <p className="text-stone-400">
            &copy; {new Date().getFullYear()} Varnan Films. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
