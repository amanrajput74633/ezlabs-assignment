import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import HighlightReel from './components/HighlightReel';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Services />
      <Portfolio />
      <HighlightReel />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
