import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Facilities from './components/Facilities';
import Gallery from './components/Gallery';
import Teachers from './components/Teachers';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-sky-200 selection:text-sky-900">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Facilities />
        <Gallery />
        <Teachers />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
