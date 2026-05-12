import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-slate-50 via-white to-sky-50 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 rounded-full bg-sky-200 opacity-20 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-yellow-200 opacity-20 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-white text-sky-600 px-4 py-2 rounded-full font-bold text-sm mb-6 border border-sky-100 shadow-sm">
            <Send size={16} />
            Hubungi Kami
          </div>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-6 tracking-tight">
            Informasi <span className="text-sky-500">Kontak</span>
          </h3>
          <p className="text-lg text-slate-600 leading-relaxed">
            Kami siap melayani dan menjawab pertanyaan Anda seputar program unggulan, fasilitas, dan pendaftaran siswa baru.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Contact Information Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Card 1: Alamat */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
              <div className="bg-sky-50 group-hover:bg-sky-500 p-4 rounded-2xl text-sky-500 group-hover:text-white transition-colors duration-300">
                <MapPin size={28} />
              </div>
              <div>
                <h5 className="font-bold text-slate-800 text-lg mb-1">Alamat Sekolah</h5>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Jl. Balongsari Tama Selatan No. 1<br />
                  Kel. Balongsari, Kec. Tandes, Kota Surabaya<br />
                  Jawa Timur, 60188
                </p>
              </div>
            </div>

            {/* Card 2: Telepon */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
              <div className="bg-green-50 group-hover:bg-green-500 p-4 rounded-2xl text-green-500 group-hover:text-white transition-colors duration-300">
                <Phone size={28} />
              </div>
              <div>
                <h5 className="font-bold text-slate-800 text-lg mb-1">Telepon & WhatsApp</h5>
                <p className="text-slate-500 text-sm leading-relaxed">
                  (031) 123-4567<br />
                  <a href="#" className="text-green-500 hover:underline font-medium">0812-3456-7890</a>
                </p>
              </div>
            </div>

            {/* Card 3: Email */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
              <div className="bg-purple-50 group-hover:bg-purple-500 p-4 rounded-2xl text-purple-500 group-hover:text-white transition-colors duration-300">
                <Mail size={28} />
              </div>
              <div>
                <h5 className="font-bold text-slate-800 text-lg mb-1">Email Resmi</h5>
                <p className="text-slate-500 text-sm leading-relaxed">
                  info@sdradenpatah.sch.id<br />
                  ppdb@sdradenpatah.sch.id
                </p>
              </div>
            </div>

            {/* Card 4: Jam Operasional */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
              <div className="bg-yellow-50 group-hover:bg-yellow-500 p-4 rounded-2xl text-yellow-500 group-hover:text-white transition-colors duration-300">
                <Clock size={28} />
              </div>
              <div>
                <h5 className="font-bold text-slate-800 text-lg mb-1">Jam Operasional</h5>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Senin - Jumat: 07.00 - 15.00 WIB<br />
                  Sabtu: 07.00 - 12.00 WIB
                </p>
              </div>
            </div>
          </div>

          {/* Google Maps Embed - Creative Shape */}
          <div className="lg:col-span-7 h-full min-h-[400px] lg:min-h-[550px] relative">
            <div className="relative w-full h-full p-3 bg-white rounded-[2.5rem] lg:rounded-tl-[6rem] lg:rounded-br-[6rem] shadow-xl shadow-sky-900/5 border border-slate-100 transform hover:scale-[1.02] transition-transform duration-500">
              <div className="w-full h-full overflow-hidden rounded-[2rem] lg:rounded-tl-[5rem] lg:rounded-br-[5rem] relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15831.135271601595!2d112.65822088715822!3d-7.26542579999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fe8364a6c3cd%3A0xb41597268c206bd5!2sSD%20Raden%20Patah!5e0!3m2!1sid!2sus!4v1778493200885!5m2!1sid!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, position: 'absolute', top: 0, left: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi SD Raden Patah"
                  className="w-full h-full grayscale-[10%] contrast-[1.05]"
                ></iframe>
              </div>          
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
