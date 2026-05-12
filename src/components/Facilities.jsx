import { Library, Monitor, Palette, Trophy } from 'lucide-react';

export default function Facilities() {
  const facilities = [
    {
      name: 'Perpustakaan Ramah Anak',
      description: 'Koleksi buku cerita Islami dan sains lengkap dengan area baca yang nyaman.',
      icon: <Library size={32} />,
      image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      color: 'bg-pink-500'
    },
    {
      name: 'Laboratorium Komputer',
      description: 'Pengenalan teknologi sejak dini dengan perangkat yang aman untuk anak.',
      icon: <Monitor size={32} />,
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      color: 'bg-sky-500'
    },
    {
      name: 'Ruang Seni & Kreativitas',
      description: 'Tempat anak mengekspresikan diri melalui seni lukis, kriya, dan musik islami.',
      icon: <Palette size={32} />,
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      color: 'bg-yellow-500'
    },
    {
      name: 'Lapangan Olahraga',
      description: 'Area bermain yang luas untuk melatih motorik kasar dan kerjasama tim.',
      icon: <Trophy size={32} />,
      image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      color: 'bg-green-500'
    }
  ];

  return (
    <section id="facilities" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-pink-500 font-bold tracking-wider uppercase text-sm mb-2">Fasilitas</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-6">Mendukung Tumbuh Kembang Anak</h3>
          <p className="text-lg text-slate-600">
            Fasilitas terbaik yang dirancang khusus untuk kenyamanan dan keamanan anak-anak saat belajar dan bermain di sekolah.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facilities.map((fac, index) => (
            <div key={index} className="group bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col">
              <div className="relative h-64 md:h-56 lg:h-64 overflow-hidden">
                <img 
                  src={fac.image} 
                  alt={fac.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                {/* Gradient overlay for better text contrast if needed later, but here just for aesthetics */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow bg-white relative z-0">
                <h4 className="text-xl font-bold text-slate-800 mb-3">{fac.name}</h4>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base">{fac.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
