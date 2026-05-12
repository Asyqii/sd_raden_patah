import { MapPin, Phone, Mail, Globe, Camera, PlayCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="text-sky-500">SD</span> Raden Patah
            </h3>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Membangun generasi cerdas, berakhlak mulia, dan berprestasi dengan nilai-nilai Islami.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-colors" title="Website">
                <Globe size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-500 hover:text-white transition-colors" title="Instagram">
                <Camera size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors" title="YouTube">
                <PlayCircle size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Tautan Cepat</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-sky-400 transition-colors">Beranda</a></li>
              <li><a href="#about" className="hover:text-sky-400 transition-colors">Tentang Kami</a></li>
              <li><a href="#facilities" className="hover:text-sky-400 transition-colors">Fasilitas</a></li>
              <li><a href="#gallery" className="hover:text-sky-400 transition-colors">Galeri</a></li>
              <li><a href="#" className="hover:text-sky-400 transition-colors">Pendaftaran Siswa Baru</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-lg font-bold text-white mb-6">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-sky-500 shrink-0 mt-1" size={20} />
                <span>Jl. Balongsari Tama Selatan No. 1, Surabaya, Jawa Timur, Indonesia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-green-500 shrink-0" size={20} />
                <span>+62 31 1234567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-yellow-500 shrink-0" size={20} />
                <span>info@sd-radenpatah.sch.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} SD Raden Patah. All rights reserved.
          </p>
          <div className="text-slate-500 text-sm flex space-x-4">
            <a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
