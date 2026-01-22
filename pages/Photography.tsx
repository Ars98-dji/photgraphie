
import React, { useState } from 'react';

const CATEGORIES = ['Tous', 'Mariage', 'Portrait', 'Mode', 'Événement', 'Paysage'];

const GALLERY: any[] = [
  { id: 1, title: 'Éclat Urbain', category: 'Mode', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800', aspect: '4/5' },
  { id: 2, title: 'Promesse Éternelle', category: 'Mariage', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800', aspect: '3/4' },
  { id: 3, title: 'Regards Profonds', category: 'Portrait', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800', aspect: '1/1' },
  { id: 4, title: 'Énergie Live', category: 'Événement', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800', aspect: '2/3' },
  { id: 5, title: 'Libre Sauvage', category: 'Paysage', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800', aspect: '4/5' },
  { id: 6, title: 'Minimaliste', category: 'Mode', image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=800', aspect: '3/4' },
];

const Photography: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Tous');

  const filteredGallery = activeTab === 'Tous' 
    ? GALLERY 
    : GALLERY.filter(item => item.category === activeTab);

  return (
    <div className="bg-background-dark min-h-screen">
      {/* Hero */}
      <section className="relative h-[80vh] w-full">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(16, 22, 34, 0.4) 0%, rgba(16, 22, 34, 1) 100%), url("https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&q=80&w=1500")` }}></div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-white text-5xl md:text-8xl font-black tracking-tighter max-w-5xl mb-8 leading-[0.9]">
            Capturer l’émotion,<br/> raconter une histoire
          </h1>
          <p className="text-white/60 text-lg md:text-xl font-light tracking-wide max-w-2xl mb-12 leading-relaxed">
            Une immersion visuelle dans l'art de l'instant. Explorez des perspectives uniques à travers l'objectif de la passion.
          </p>
          <div className="flex gap-6">
            <button className="px-10 py-5 bg-primary text-white text-xs font-black tracking-[0.2em] rounded-xl hover:scale-105 transition-transform shadow-2xl shadow-primary/30">
              DÉCOUVRIR LE PORTFOLIO
            </button>
            <button className="px-10 py-5 bg-white/5 border border-white/10 backdrop-blur-md text-white text-xs font-black tracking-[0.2em] rounded-xl hover:bg-white/10 transition-all">
              EN SAVOIR PLUS
            </button>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
          <div className="max-w-xl">
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Galerie Sélectionnée</span>
            <h2 className="text-white text-4xl md:text-5xl font-black tracking-tight">L'Art de l'Instant</h2>
            <div className="w-20 h-1.5 bg-primary mt-6 rounded-full"></div>
          </div>
          
          <div className="flex gap-3 flex-wrap">
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-8 py-3 rounded-full text-xs font-bold tracking-widest transition-all ${activeTab === cat ? 'bg-primary text-white' : 'bg-white/5 border border-white/10 text-white/50 hover:bg-white/10'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="masonry-grid">
          {filteredGallery.map((item) => (
            <div key={item.id} className="masonry-item group relative overflow-hidden rounded-2xl bg-white/5 aspect-auto">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                <span className="text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-2">{item.category}</span>
                <h3 className="text-white text-2xl font-bold">{item.title}</h3>
                <button className="mt-6 w-fit text-xs font-bold text-white border-b-2 border-primary pb-1">DÉTAILS DU PROJET</button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-20">
          <button className="flex items-center gap-4 text-white/40 hover:text-white transition-all group px-10 py-4 border border-white/10 rounded-xl hover:bg-white/5">
            <span className="font-black tracking-[0.3em] uppercase text-xs">Charger plus de projets</span>
            <span className="material-symbols-outlined text-sm group-hover:translate-x-2 transition-transform">east</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Photography;
