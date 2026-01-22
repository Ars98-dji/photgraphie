
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="bg-background-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-12">
        <div className="max-w-3xl">
          <span className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] block mb-6">Parlons de vos projets</span>
          <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tighter text-white mb-8">Get in Touch</h1>
          <p className="text-white/50 text-xl font-light max-w-2xl leading-relaxed">
            Whether you're looking for professional photography, musical expertise, or literary collaborations, our team is ready to connect.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          {/* Form */}
          <div className="lg:col-span-7">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/40 px-1">Full Name</label>
                  <input className="w-full rounded-2xl border border-white/5 bg-white/5 text-white h-16 px-6 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" placeholder="John Doe" type="text" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/40 px-1">Email Address</label>
                  <input className="w-full rounded-2xl border border-white/5 bg-white/5 text-white h-16 px-6 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" placeholder="john@example.com" type="email" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40 px-1">Department</label>
                <select className="w-full rounded-2xl border border-white/5 bg-white/5 text-white h-16 px-6 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none appearance-none cursor-pointer">
                  <option>Photography Inquiry</option>
                  <option>Musical Instruments</option>
                  <option>eBook Publishing</option>
                  <option>General Information</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40 px-1">Message</label>
                <textarea className="w-full rounded-2xl border border-white/5 bg-white/5 text-white p-6 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-none" placeholder="Tell us about your project or inquiry..." rows={6}></textarea>
              </div>
              <button className="w-full md:w-auto px-12 h-16 bg-primary text-white font-black rounded-2xl hover:bg-blue-600 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-4 text-xs tracking-widest shadow-2xl shadow-primary/20">
                SEND MESSAGE <span className="material-symbols-outlined text-sm">send</span>
              </button>
            </form>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-5 lg:pl-10">
            <div className="space-y-12">
              <div className="bg-[#1a2233] border border-white/5 rounded-3xl p-10 space-y-10 shadow-2xl shadow-black/40">
                <h3 className="text-2xl font-bold text-white tracking-tight">Contact Information</h3>
                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="bg-primary/10 p-4 rounded-xl text-primary">
                      <span className="material-symbols-outlined">mail</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-black tracking-widest text-white/40 uppercase mb-1">Email us at</p>
                      <p className="font-bold text-lg text-white">hello@multiuniverse.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="bg-primary/10 p-4 rounded-xl text-primary">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-black tracking-widest text-white/40 uppercase mb-1">Visit our studio</p>
                      <p className="font-bold text-lg text-white">123 Creative Avenue, Arts District<br/>75001 Paris, France</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-10 border-t border-white/5">
                  <p className="text-xs font-bold mb-6 text-white/40 uppercase tracking-widest">Need an immediate answer?</p>
                  <a href="#" className="flex items-center justify-center gap-4 w-full py-5 bg-[#25D366] text-white rounded-2xl font-black text-xs tracking-widest hover:brightness-110 transition-all shadow-xl shadow-green-500/10">
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path></svg>
                    CONTACTER VIA WHATSAPP
                  </a>
                </div>
              </div>

              <div className="rounded-[2.5rem] overflow-hidden h-72 relative border border-white/5 shadow-2xl">
                <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" alt="Studio Location" />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 to-transparent flex items-end p-8">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">Studio Location: 48.8566° N, 2.3522° E</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
