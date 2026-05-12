import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    welcome: "Selamat Datang",
    title: "SD Raden Patah",
    subtitle: "Belajar Ceria, Berakhlak Mulia"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    welcome: "Prestasi Unggul",
    title: "Sekolah Berakreditasi A",
    subtitle: "Membentuk generasi berprestasi dengan fondasi Islam"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    welcome: "Fasilitas Modern",
    title: "Lingkungan Ramah Anak",
    subtitle: "Belajar menyenangkan di lingkungan yang aman dan nyaman"
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Slider Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          
          {/* Base Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>
          
          {/* Decorative curved overlays matching the requested style */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden flex justify-center items-center">
            {/* Left curved shape */}
            <div className="absolute w-[120%] h-[150%] bg-black/30 rounded-[50%] -left-[60%] shadow-2xl"></div>
            {/* Right curved shape */}
            <div className="absolute w-[120%] h-[150%] bg-black/30 rounded-[50%] -right-[60%] shadow-2xl"></div>
          </div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto flex flex-col items-center justify-center">
        <h2 className="text-white text-xl md:text-3xl font-semibold mb-2 drop-shadow-md tracking-wide">
          Selamat Datang di
        </h2>
        <h1 className="text-[#ffda44] text-5xl md:text-7xl lg:text-8xl font-bold mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-tight">
          SD Raden Patah
        </h1>
        <p className="text-white text-lg md:text-2xl drop-shadow-md font-light mb-10">
          Belajar Ceria, Berakhlak Mulia
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-[fadeIn_1s_ease-in-out_forwards]" style={{animationDelay: '0.5s'}}>
          <a href="#contact" className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-3 rounded-full font-bold text-lg transition-all shadow-lg hover:-translate-y-1 transform">
            Daftar Sekarang
          </a>
          <a href="#about" className="bg-black/30 hover:bg-black/50 backdrop-blur-sm border border-white/50 text-white px-8 py-3 rounded-full font-bold text-lg transition-all shadow-lg hover:-translate-y-1 transform">
            Pelajari Lebih Lanjut
          </a>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 z-30 p-2 text-white/50 hover:text-white transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft size={56} strokeWidth={1} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 z-30 p-2 text-white/50 hover:text-white transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight size={56} strokeWidth={1} />
      </button>
      
      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-[#ffda44] w-8' : 'bg-white/50 w-2 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
