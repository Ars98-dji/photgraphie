
import React from 'react';

const INSTRUMENTS = [
  { id: '1', name: 'Taylor Custom 814ce', price: '4,290€', description: 'Table en épicéa de Sitka, dos et éclisses en palissandre indien. Un son d\'une pureté exceptionnelle.', image: 'https://images.unsplash.com/photo-1550985543-f47f38aeee65?auto=format&fit=crop&q=80&w=800', badge: 'ÉDITION LIMITÉE' },
  { id: '2', name: 'Maître Luthier 1740', price: '8,900€', description: 'Reproduction fidèle d\'un modèle baroque, vernis à l\'huile traditionnel et bois séché 30 ans.', image: 'https://images.unsplash.com/photo-1612225330812-01a9c6b355ec?auto=format&fit=crop&q=80&w=800', badge: 'ARTISANAL' },
  { id: '3', name: 'Fender 60th Anniversary', price: '2,150€', description: 'Modèle de collection, micros custom \'69, parfait état de conservation. Un morceau d\'histoire.', image: 'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?auto=format&fit=crop&q=80&w=800', badge: 'OCCASION OR' },
  { id: '4', name: 'Harpe Salvi Apollo', price: '15,400€', description: 'L\'excellence de la lutherie italienne. Une projection sonore inégalée pour les grands orchestres.', image: 'https://images.unsplash.com/photo-1544627836-822bfe450209?auto=format&fit=crop&q=80&w=800' },
  { id: '5', name: 'Steinway & Sons B-211', price: '95,000€', description: 'Le piano demi-queue par excellence. Équilibre parfait et richesse harmonique légendaire.', image: 'https://images.unsplash.com/photo-1520522158491-3a9228eaa562?auto=format&fit=crop&q=80&w=800', badge: 'PRESTIGE' },
  { id: '6', name: 'Stradivarius Tribute', price: '12,500€', description: 'Une sonorité profonde et complexe, idéal pour les solistes cherchant une signature unique.', image: 'https://images.unsplash.com/photo-1460039230329-eb0f8a447773?auto=format&fit=crop&q=80&w=800' },
];

const Instruments: React.FC = () => {
  return (
    <div className="bg-background-dark min-h-screen">
      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-3 mb-10 text-[10px] font-black tracking-widest uppercase text-white/30">
          <a href="#" className="hover:text-primary transition-colors">ACCUEIL</a>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <span className="text-white">INSTRUMENTS</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sidebar */}
          <aside className="w-full lg:w-72 shrink-0 space-y-12">
            <div className="sticky top-32 space-y-12">
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-6">Catégories</h3>
                <div className="space-y-2">
                  <button className="flex items-center gap-4 w-full px-5 py-4 rounded-xl bg-primary text-white font-bold transition-all shadow-xl shadow-primary/20">
                    <span className="material-symbols-outlined text-xl">music_note</span>
                    <span>Cordes</span>
                  </button>
                  <button className="flex items-center gap-4 w-full px-5 py-4 rounded-xl hover:bg-white/5 text-white/50 hover:text-white transition-all">
                    <span className="material-symbols-outlined text-xl">article</span>
                    <span>Percussions</span>
                  </button>
                  <button className="flex items-center gap-4 w-full px-5 py-4 rounded-xl hover:bg-white/5 text-white/50 hover:text-white transition-all">
                    <span className="material-symbols-outlined text-xl">piano</span>
                    <span>Claviers</span>
                  </button>
                  <button className="flex items-center gap-4 w-full px-5 py-4 rounded-xl hover:bg-white/5 text-white/50 hover:text-white transition-all">
                    <span className="material-symbols-outlined text-xl">temple_hindu</span>
                    <span>Traditionnels</span>
                  </button>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-gradient-to-br from-primary to-blue-700 text-white shadow-2xl shadow-primary/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-10 -mt-10 size-32 rounded-full bg-white/10 blur-2xl"></div>
                <div className="relative z-10">
                  <p className="text-[10px] font-black tracking-[0.2em] uppercase mb-2 opacity-70">Service Concierge</p>
                  <h4 className="text-2xl font-black mb-6 leading-tight">Besoin d'aide pour choisir ?</h4>
                  <button className="w-full bg-white text-primary text-xs font-black py-4 rounded-xl hover:scale-105 transition-all uppercase tracking-widest shadow-xl">
                    Parler à un expert
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-12">
            <div>
              <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter text-white">Instruments d'Exception</h1>
              <p className="text-lg text-white/50 max-w-2xl leading-relaxed font-light">
                Découvrez notre sélection haut de gamme pour musiciens exigeants. Chaque pièce est sélectionnée pour son acoustique unique et sa finition irréprochable.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 py-8 border-y border-white/5">
              <button className="px-6 py-3 rounded-xl border border-white/10 text-xs font-bold text-white/70 hover:border-primary transition-all flex items-center gap-2">
                Trier par: Prix <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
              <button className="px-6 py-3 rounded-xl border border-white/10 text-xs font-bold text-white/70 hover:border-primary transition-all flex items-center gap-2">
                Marque <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
              <button className="px-6 py-3 rounded-xl border border-primary bg-primary/10 text-xs font-bold text-primary transition-all flex items-center gap-2">
                État: Neuf <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
              {INSTRUMENTS.map((item) => (
                <div key={item.id} className="group bg-[#1a2233] rounded-[2rem] overflow-hidden border border-white/5 flex flex-col transition-all hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary/10">
                  <div className="relative h-72 overflow-hidden bg-slate-800">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    {item.badge && (
                      <div className="absolute top-6 left-6">
                        <span className="bg-primary text-white text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-xl">
                          {item.badge}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <h3 className="text-xl font-bold text-white leading-tight">{item.name}</h3>
                      <p className="text-primary font-black text-xl">{item.price}</p>
                    </div>
                    <p className="text-sm text-white/40 mb-10 line-clamp-3 leading-relaxed font-light">{item.description}</p>
                    <div className="mt-auto space-y-4">
                      <button className="w-full bg-[#25D366] text-white flex items-center justify-center gap-3 py-4 rounded-xl font-black text-[10px] tracking-widest hover:brightness-110 transition-all uppercase">
                        <span className="material-symbols-outlined text-xl">chat</span>
                        Commander via WhatsApp
                      </button>
                      <button className="w-full py-2 text-[10px] font-black text-white/30 hover:text-primary transition-all uppercase tracking-[0.2em]">
                        Voir les détails techniques
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center items-center gap-4 pt-16">
              <button className="p-4 rounded-xl border border-white/5 text-white/20" disabled><span className="material-symbols-outlined">arrow_back</span></button>
              <div className="flex gap-2">
                <button className="size-12 rounded-xl bg-primary text-white font-black text-sm">1</button>
                <button className="size-12 rounded-xl hover:bg-white/5 text-white/40 font-black text-sm transition-all">2</button>
                <button className="size-12 rounded-xl hover:bg-white/5 text-white/40 font-black text-sm transition-all">3</button>
              </div>
              <button className="p-4 rounded-xl border border-white/10 text-white/40 hover:bg-white/5 transition-all"><span className="material-symbols-outlined">arrow_forward</span></button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Instruments;
