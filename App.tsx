
import React, { useState } from 'react';

type View = 'HOME' | 'PHOTO' | 'MUSIC' | 'BOOKS';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('HOME');
  const [photoFilter, setPhotoFilter] = useState('Tous');

  // --- DATA ---
  const GALLERY = [
    { id: 1, title: 'Éclat Urbain', cat: 'Mode', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800' },
    { id: 2, title: 'Promesse', cat: 'Mariage', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800' },
    { id: 3, title: 'Regards', cat: 'Portrait', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800' },
    { id: 4, title: 'Sauvage', cat: 'Paysage', img: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800' },
    { id: 5, title: 'Minimal', cat: 'Mode', img: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=800' },
    { id: 6, title: 'Concert', cat: 'Event', img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800' },
  ];

  const INSTRUMENTS = [
    { id: 1, name: 'Taylor Custom 814ce', price: '4,290€', cat: 'Cordes', img: 'https://images.unsplash.com/photo-1550985543-f47f38aeee65?auto=format&fit=crop&q=80&w=800' },
    { id: 2, name: 'Steinway B-211', price: '95,000€', cat: 'Claviers', img: 'https://images.unsplash.com/photo-1520522158491-3a9228eaa562?auto=format&fit=crop&q=80&w=800' },
    { id: 3, name: 'Stradivarius Tribute', price: '12,500€', cat: 'Cordes', img: 'https://images.unsplash.com/photo-1460039230329-eb0f8a447773?auto=format&fit=crop&q=80&w=800' },
  ];

  const BOOKS = [
    { id: 1, title: 'Clean Code', author: 'R. Martin', price: '24.99€', img: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&q=80&w=400' },
    { id: 2, title: 'Deep Work', author: 'C. Newport', price: '15.00€', img: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400' },
    { id: 3, title: 'Atomic Habits', author: 'J. Clear', price: '18.00€', img: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400' },
  ];

  // --- VIEWS ---
  const HomeView = () => (
    <div className="animate-in fade-in duration-700">
      <section className="relative h-[80vh] flex items-center justify-center text-center px-6 overflow-hidden rounded-[3rem] mt-4 mx-4">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-20 max-w-4xl space-y-8">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">ICE HUB EXPERIENCE</h1>
          <p className="text-xl text-white/60 font-light max-w-2xl mx-auto">Explorez nos univers premium : Photographie, Musique et Édition.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => setCurrentView('PHOTO')} className="px-10 py-5 bg-primary text-white font-black rounded-2xl text-xs tracking-widest hover:scale-105 transition-all">PHOTOGRAPHIE</button>
            <button onClick={() => setCurrentView('MUSIC')} className="px-10 py-5 bg-white/10 backdrop-blur-md text-white font-black rounded-2xl text-xs tracking-widest hover:bg-white/20 transition-all">INSTRUMENTS</button>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        <div onClick={() => setCurrentView('PHOTO')} className="group cursor-pointer space-y-6">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl"><img src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /></div>
          <h3 className="text-2xl font-bold">Vision Artistique</h3>
        </div>
        <div onClick={() => setCurrentView('MUSIC')} className="group cursor-pointer space-y-6">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl"><img src="https://images.unsplash.com/photo-1520522158491-3a9228eaa562?w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /></div>
          <h3 className="text-2xl font-bold">Lutherie de Prestige</h3>
        </div>
        <div onClick={() => setCurrentView('BOOKS')} className="group cursor-pointer space-y-6">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl"><img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /></div>
          <h3 className="text-2xl font-bold">Savoir Numérique</h3>
        </div>
      </section>
    </div>
  );

  const PhotoView = () => (
    <div className="animate-in slide-in-from-bottom-10 duration-500 max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
        <div>
          <h2 className="text-5xl font-black mb-4">Photographie d'Art</h2>
          <p className="text-white/40">L'instant capturé à travers le prisme de l'émotion.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {['Tous', 'Mode', 'Mariage', 'Portrait', 'Paysage'].map(f => (
            <button key={f} onClick={() => setPhotoFilter(f)} className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest transition-all ${photoFilter === f ? 'bg-primary text-white' : 'bg-white/5 text-white/40'}`}>{f}</button>
          ))}
        </div>
      </div>
      <div className="masonry">
        {GALLERY.filter(i => photoFilter === 'Tous' || i.cat === photoFilter).map(i => (
          <div key={i.id} className="masonry-item group relative overflow-hidden rounded-2xl">
            <img src={i.img} className="w-full grayscale group-hover:grayscale-0 transition-all duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
              <span className="text-primary font-bold text-[10px] tracking-widest uppercase">{i.cat}</span>
              <h4 className="text-xl font-bold">{i.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const MusicView = () => (
    <div className="animate-in slide-in-from-bottom-10 duration-500 max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-5xl font-black mb-16">Instruments d'Exception</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {INSTRUMENTS.map(i => (
          <div key={i.id} className="bg-surface rounded-[2rem] overflow-hidden border border-white/5 flex flex-col group">
            <div className="h-64 overflow-hidden"><img src={i.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /></div>
            <div className="p-8 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">{i.name}</h3>
                <span className="text-primary font-black">{i.price}</span>
              </div>
              <p className="text-white/40 text-sm font-light">Un chef-d'œuvre de lutherie sélectionné pour sa pureté acoustique.</p>
              <button onClick={() => alert('Contactez notre concierge pour cet instrument.')} className="w-full py-4 bg-primary text-white rounded-xl font-black text-xs tracking-widest">COMMANDER</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const BooksView = () => (
    <div className="animate-in slide-in-from-bottom-10 duration-500 max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-5xl font-black mb-16">Bibliothèque Digitale</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {BOOKS.map(b => (
          <div key={b.id} className="group cursor-pointer">
            <div className="aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl mb-4"><img src={b.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" /></div>
            <h3 className="font-bold truncate">{b.title}</h3>
            <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">{b.author}</p>
            <p className="text-primary font-black mt-2">{b.price}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <header className="h-20 glass fixed top-0 w-full z-50 px-8 flex items-center justify-between">
        <div onClick={() => setCurrentView('HOME')} className="flex items-center gap-3 cursor-pointer">
          <div className="size-10 bg-primary flex items-center justify-center rounded-xl shadow-lg shadow-primary/20"><span className="material-symbols-outlined text-white">diamond</span></div>
          <span className="font-black text-xl tracking-tighter uppercase">ICE HUB</span>
        </div>
        <nav className="hidden md:flex gap-10">
          {(['PHOTO', 'MUSIC', 'BOOKS'] as View[]).map(v => (
            <button 
              key={v} 
              onClick={() => setCurrentView(v)} 
              className={`text-[10px] font-black tracking-[0.2em] uppercase transition-all ${currentView === v ? 'text-primary' : 'text-white/40 hover:text-white'}`}
            >
              {v === 'PHOTO' ? 'Photographie' : v === 'MUSIC' ? 'Instruments' : 'eBooks'}
            </button>
          ))}
        </nav>
        <button className="px-6 py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-black tracking-widest">CONNEXION</button>
      </header>

      <main className="flex-grow pt-28">
        {currentView === 'HOME' && <HomeView />}
        {currentView === 'PHOTO' && <PhotoView />}
        {currentView === 'MUSIC' && <MusicView />}
        {currentView === 'BOOKS' && <BooksView />}
      </main>

      <footer className="py-12 border-t border-white/5 text-center px-6">
        <p className="text-[10px] font-black tracking-[0.4em] text-white/20 uppercase">© 2024 ICE HUB TECHNOLOGY — TOUS DROITS RÉSERVÉS</p>
      </footer>
    </div>
  );
};

export default App;
