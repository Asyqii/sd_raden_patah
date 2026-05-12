import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const teachers = [
  {
    id: 1,
    name: "Ahmad Zainuddin, S.Pd., M.Pd.",
    role: "Kepala Sekolah",
    category: "Pimpinan",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    subject: "Manajemen Pendidikan",
  },
  {
    id: 2,
    name: "Siti Aminah, S.Pd.I.",
    role: "Wakil Kepala Sekolah",
    category: "Pimpinan",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    subject: "Guru Agama Islam",
  },
  {
    id: 3,
    name: "Budi Santoso, S.Pd.",
    role: "Wali Kelas 6",
    category: "Wali Kelas",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    subject: "Matematika",
  },
  {
    id: 4,
    name: "Rina Marlina, S.Pd.",
    role: "Wali Kelas 1",
    category: "Wali Kelas",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    subject: "Tematik",
  },
  {
    id: 5,
    name: "Dimas Anggara, S.Kom.",
    role: "Guru Bidang Studi",
    category: "Guru Mapel",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    subject: "TIK & Komputer",
  },
  {
    id: 6,
    name: "Nurul Hidayati, S.Pd.",
    role: "Guru Bidang Studi",
    category: "Guru Mapel",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    subject: "Bahasa Inggris",
  },
  {
    id: 7,
    name: "Hendra Wijaya, S.Or.",
    role: "Guru Bidang Studi",
    category: "Guru Mapel",
    image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    subject: "Penjasorkes (Olahraga)",
  },
  {
    id: 8,
    name: "Dewi Lestari, S.Sn.",
    role: "Guru Ekstrakurikuler",
    category: "Lainnya",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    subject: "Seni Budaya",
  },
  {
    id: 9,
    name: "Bagus Setiawan, S.E.",
    role: "Staff Tata Usaha",
    category: "Staff TU",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    subject: "Administrasi",
  },
  {
    id: 10,
    name: "Lina Mariana, A.Md.",
    role: "Staff Tata Usaha",
    category: "Staff TU",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    subject: "Keuangan",
  }
];

const categories = ["Semua", "Pimpinan", "Wali Kelas", "Guru Mapel", "Staff TU", "Lainnya"];

export default function Teachers() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const filteredTeachers = activeCategory === "Semua" 
    ? teachers 
    : teachers.filter(teacher => teacher.category === activeCategory);

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  const getIndex = useCallback((offset) => {
    const len = filteredTeachers.length;
    if (len === 0) return 0;
    return ((currentIndex + offset) % len + len) % len;
  }, [currentIndex, filteredTeachers.length]);

  const handlePrev = () => {
    if (isAnimating || filteredTeachers.length <= 1) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + filteredTeachers.length) % filteredTeachers.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleNext = useCallback(() => {
    if (isAnimating || filteredTeachers.length <= 1) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % filteredTeachers.length);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating, filteredTeachers.length]);

  useEffect(() => {
    if (filteredTeachers.length <= 1) return;
    const interval = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [handleNext, filteredTeachers.length]);

  const getCardStyle = (offset) => {
    const base = {
      transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'absolute',
      top: '0',
    };

    switch (offset) {
      case -2:
        return { ...base, transform: 'translateX(-160%) scale(0.6) rotateY(30deg)', opacity: 0.25, zIndex: 1, filter: 'blur(4px) brightness(0.6)' };
      case -1:
        return { ...base, transform: 'translateX(-85%) scale(0.8) rotateY(18deg)', opacity: 0.55, zIndex: 2, filter: 'blur(1.5px) brightness(0.75)' };
      case 0:
        return { ...base, transform: 'translateX(0%) scale(1) rotateY(0deg)', opacity: 1, zIndex: 5, filter: 'blur(0px) brightness(1)' };
      case 1:
        return { ...base, transform: 'translateX(85%) scale(0.8) rotateY(-18deg)', opacity: 0.55, zIndex: 2, filter: 'blur(1.5px) brightness(0.75)' };
      case 2:
        return { ...base, transform: 'translateX(160%) scale(0.6) rotateY(-30deg)', opacity: 0.25, zIndex: 1, filter: 'blur(4px) brightness(0.6)' };
      default:
        return { ...base, transform: 'translateX(0%) scale(0) rotateY(0deg)', opacity: 0, zIndex: 0 };
    }
  };

  const visibleOffsets = [-2, -1, 0, 1, 2];

  return (
    <section id="teachers" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-sky-900/40 rounded-full mix-blend-screen filter blur-3xl"></div>
        <div className="absolute top-1/2 -left-24 w-72 h-72 bg-indigo-900/30 rounded-full mix-blend-screen filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-sky-800/20 rounded-full mix-blend-screen filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-sky-400 font-bold tracking-wide uppercase text-sm mb-2">Tenaga Pendidik & Kependidikan</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            SDM <span className="text-sky-400">Hebat Kami</span>
          </h3>
          <p className="text-lg text-slate-400 leading-relaxed">
            Didukung oleh tenaga pendidik dan kependidikan yang profesional, berpengalaman, dan berdedikasi tinggi dalam mendidik generasi penerus bangsa.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                activeCategory === category 
                  ? "bg-sky-500 text-white border-sky-500 shadow-lg shadow-sky-500/30" 
                  : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:border-white/20 hover:text-sky-400"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* 3D Carousel */}
        {filteredTeachers.length > 0 ? (
          <div className="relative">
            <div 
              className="relative flex justify-center items-center mx-auto"
              style={{ perspective: '1200px', height: '520px', maxWidth: '900px' }}
            >
              {visibleOffsets.map((offset) => {
                const idx = getIndex(offset);
                const teacher = filteredTeachers[idx];
                if (!teacher) return null;

                return (
                  <div
                    key={`${teacher.id}-${offset}`}
                    className="w-72 md:w-[300px]"
                    style={{
                      ...getCardStyle(offset),
                      left: '50%',
                      marginLeft: '-150px',
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {/* Full Photo — no card wrapper */}
                    <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                      <img 
                        src={teacher.image} 
                        alt={teacher.name} 
                        className="w-full h-full object-cover object-top"
                      />
                      {/* Gradient overlay at bottom for text */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
                      
                      {/* Text overlay on photo */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 pb-8">
                        <div className="inline-block bg-sky-500/90 backdrop-blur-sm px-4 py-1 rounded-full mb-3">
                          <p className="text-white text-xs font-bold uppercase tracking-wider">{teacher.subject}</p>
                        </div>
                        <h4 className="text-white font-bold text-xl drop-shadow-lg leading-tight">{teacher.name}</h4>
                        <p className="text-sky-300 font-medium text-sm mt-1.5">{teacher.role}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-2 md:left-8 lg:left-16 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-full shadow-lg flex items-center justify-center hover:bg-sky-500 transition-all duration-300 border border-white/20 hover:border-sky-500"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-2 md:right-8 lg:right-16 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-full shadow-lg flex items-center justify-center hover:bg-sky-500 transition-all duration-300 border border-white/20 hover:border-sky-500"
            >
              <ChevronRight size={24} />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {filteredTeachers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (!isAnimating) {
                      setIsAnimating(true);
                      setCurrentIndex(index);
                      setTimeout(() => setIsAnimating(false), 500);
                    }
                  }}
                  className={`rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'w-8 h-3 bg-sky-500' 
                      : 'w-3 h-3 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-400 text-lg">Belum ada data untuk kategori ini.</p>
          </div>
        )}
        
      </div>
    </section>
  );
}
