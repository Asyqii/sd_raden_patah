import { Heart, Book, Users, Shield } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Heart size={32} className="text-pink-500" />,
      title: 'Pendidikan Karakter',
      description: 'Menanamkan akhlak mulia dan nilai-nilai Islami sejak dini melalui pembiasaan sehari-hari.',
      bgColor: 'bg-pink-100'
    },
    {
      icon: <Book size={32} className="text-sky-500" />,
      title: 'Kurikulum Unggul',
      description: 'Perpaduan kurikulum nasional dan keagamaan yang dirancang agar anak belajar dengan menyenangkan.',
      bgColor: 'bg-sky-100'
    },
    {
      icon: <Users size={32} className="text-yellow-500" />,
      title: 'Guru Berdedikasi',
      description: 'Didik oleh para pendidik profesional yang sabar, penyayang, dan kompeten di bidangnya.',
      bgColor: 'bg-yellow-100'
    },
    {
      icon: <Shield size={32} className="text-green-500" />,
      title: 'Lingkungan Aman',
      description: 'Fasilitas dan lingkungan sekolah yang aman, bersih, dan mendukung kreativitas anak.',
      bgColor: 'bg-green-100'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sky-500 font-bold tracking-wider uppercase text-sm mb-2">Tentang Kami</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-6">Membangun Generasi Qur'ani yang Cerdas dan Ceria</h3>
          <p className="text-lg text-slate-600">
            SD Raden Patah adalah sekolah dasar Islam terpadu yang berkomitmen untuk memberikan pendidikan terbaik. Kami percaya bahwa setiap anak adalah bintang yang siap bersinar dengan potensinya masing-masing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-100 border border-slate-50 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 transform rotate-3`}>
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h4>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Vision Mission Banner */}
        <div className="mt-20 bg-sky-500 rounded-[3rem] p-10 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-sky-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-600 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10">
            <h4 className="text-3xl font-bold mb-4">Visi Kami</h4>
            <p className="text-xl md:text-2xl font-medium leading-relaxed max-w-4xl mx-auto">
              "Menjadi lembaga pendidikan dasar yang unggul dalam membentuk generasi beriman, berakhlak mulia, cerdas, kreatif, dan berwawasan global."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
