import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const images = [
    { url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Belajar di Kelas' },
    { url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Olahraga Bersama' },
    { url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Kerja Kelompok' },
    { url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Bermain' },
    { url: 'https://images.unsplash.com/photo-1511629091441-ee46146481b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Kegiatan Pramuka' },
    { url: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Membaca di Perpustakaan' },
    { url: 'https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Kegiatan Seni' },
    { url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Praktek Komputer' },
    { url: 'https://images.unsplash.com/photo-1511629091441-ee46146481b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Kunjungan Edukasi' },
    { url: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Eksperimen Sains' },
  ];

  const displayedImages = images.slice(0, 6);
  const remainingCount = images.length - 6;

  const openModal = (index) => setSelectedIndex(index);
  const closeModal = () => setSelectedIndex(null);

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-green-500 font-bold tracking-wider uppercase text-sm mb-2">Galeri Kegiatan</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-6">Momen Ceria Anak-Anak</h3>
          <p className="text-lg text-slate-600">
            Mengabadikan momen-momen indah saat anak-anak belajar, bermain, dan berkarya bersama di lingkungan sekolah.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {displayedImages.map((img, index) => {
            const isLastDisplayed = index === 5;
            const showOverlay = isLastDisplayed && remainingCount > 0;
            return (
              <div 
                key={index} 
                onClick={() => openModal(index)}
                className={`group relative overflow-hidden rounded-3xl cursor-pointer ${index === 0 || index === 3 ? 'md:col-span-2 md:row-span-2' : ''}`}
              >
                <div className={`w-full ${index === 0 || index === 3 ? 'h-64 md:h-full' : 'h-48 md:h-64'}`}>
                  <img 
                    src={img.url} 
                    alt={img.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  />
                  
                  {/* Default Hover Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 ${showOverlay ? 'hidden' : ''}`}>
                    <h4 className="text-white font-bold text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {img.title}
                    </h4>
                  </div>

                  {/* See More Overlay (Always visible on the last item if there are more) */}
                  {showOverlay && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center transition-colors duration-300 group-hover:bg-black/70">
                      <div className="text-center">
                        <span className="text-white text-4xl md:text-5xl font-bold block mb-2">+{remainingCount}</span>
                        <span className="text-white/90 text-sm md:text-base font-medium">Lihat Semua</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={closeModal}
        >
          {/* Close button */}
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            onClick={closeModal}
          >
            <X size={36} />
          </button>

          {/* Prev button */}
          <button 
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-2 bg-black/20 hover:bg-black/40 rounded-full"
            onClick={handlePrev}
          >
            <ChevronLeft size={40} />
          </button>

          {/* Image */}
          <div className="max-w-5xl w-full max-h-[85vh] px-4 md:px-20 flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img 
              src={images[selectedIndex].url} 
              alt={images[selectedIndex].title} 
              className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
            />
            <div className="mt-6 text-center">
              <h4 className="text-white font-bold text-2xl mb-2">{images[selectedIndex].title}</h4>
              <p className="text-white/60 text-sm">Foto {selectedIndex + 1} dari {images.length}</p>
            </div>
          </div>

          {/* Next button */}
          <button 
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-2 bg-black/20 hover:bg-black/40 rounded-full"
            onClick={handleNext}
          >
            <ChevronRight size={40} />
          </button>
        </div>
      )}
    </section>
  );
}
