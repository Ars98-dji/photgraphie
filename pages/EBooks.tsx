
import React from 'react';

const BOOKS = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', price: '24.99€', image: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&q=80&w=400' },
  { id: 2, title: 'Deep Work', author: 'Cal Newport', price: '15.00€', image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400' },
  { id: 3, title: 'Atomic Habits', author: 'James Clear', price: '18.00€', image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400' },
  { id: 4, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', price: '29.99€', image: 'https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&q=80&w=400' },
  { id: 5, title: 'Start with Why', author: 'Simon Sinek', price: '14.50€', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400' },
  { id: 6, title: 'Creative Confidence', author: 'Tom Kelley', price: '16.99€', image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=400' },
  { id: 7, title: 'Zero to One', author: 'Peter Thiel', price: '21.00€', image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&q=80&w=400' },
  { id: 8, title: 'Ego is the Enemy', author: 'Ryan Holiday', price: '17.50€', image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=400' },
];

const EBooks: React.FC = () => {
  return (
    <div className="bg-[#0b0d11] min-h-screen">
      <main className="max-w-[1440px] mx-auto px-6 py-12">
        {/* Spotlight Section */}
        <section className="mb-24">
          <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-r from-primary/10 to-transparent border border-white/5 p-12 lg:p-20">
            <div className="absolute top-0 right-0 -mr-40 -mt-40 size-[40rem] rounded-full bg-primary/5 blur-[120px]"></div>
            <div className="flex flex-col lg:flex-row gap-16 items-center relative z-10">
              <div className="w-full lg:w-1/3 aspect-[2/3] max-w-[340px] shadow-[0_50px_100px_-20px_rgba(19,91,236,0.3)] rounded-2xl overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600" 
                  alt="Featured Book"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 text-center lg:text-left space-y-8">
                <div className="inline-block px-5 py-2 rounded-full bg-primary/20 text-primary text-[10px] font-black tracking-[0.3em] uppercase">Livre du mois</div>
                <h2 className="text-5xl lg:text-7xl font-black text-white tracking-tighter leading-tight">The Lean Startup</h2>
                <p className="text-white/40 text-xl max-w-2xl leading-relaxed font-light">
                  Apprenez comment l'innovation constante crée des entreprises radicalement couronnées de succès. Un incontournable pour tout entrepreneur moderne.
                </p>
                <div className="flex flex-wrap gap-6 justify-center lg:justify-start pt-4">
                  <button className="bg-primary hover:bg-blue-600 text-white font-black py-5 px-10 rounded-xl transition-all flex items-center gap-3 text-xs tracking-widest shadow-2xl shadow-primary/20">
                    <span className="material-symbols-outlined text-lg">shopping_bag</span>
                    ACHETER MAINTENANT — 19.99€
                  </button>
                  <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-black py-5 px-10 rounded-xl transition-all text-xs tracking-widest">
                    APERÇU GRATUIT
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="mb-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-b border-white/5 pb-8">
            <div className="flex gap-4 overflow-x-auto pb-4 md:pb-0 w-full md:w-auto no-scrollbar">
              <button className="px-8 py-3 rounded-full bg-primary text-white text-xs font-black tracking-widest">TOUS</button>
              {['BUSINESS', 'TECHNOLOGIE', 'DESIGN', 'FICTION'].map(cat => (
                <button key={cat} className="px-8 py-3 rounded-full bg-white/5 border border-white/10 text-white/40 text-xs font-black tracking-widest hover:bg-white/10 transition-all">
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4 text-white/30 text-xs font-black tracking-widest whitespace-nowrap">
              <span>TRIER PAR :</span>
              <select className="bg-transparent border-none text-white focus:ring-0 cursor-pointer font-black text-xs p-0 pr-8">
                <option>PLUS POPULAIRES</option>
                <option>NOUVEAUTÉS</option>
                <option>PRIX CROISSANT</option>
              </select>
            </div>
          </div>
        </section>

        {/* Grid */}
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-12">
          {BOOKS.map((book) => (
            <div key={book.id} className="group flex flex-col gap-6 cursor-pointer">
              <div className="relative aspect-[2/3] rounded-[1.5rem] overflow-hidden shadow-2xl transition-all duration-500 group-hover:-translate-y-4 group-hover:shadow-primary/30">
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                  <button className="w-full bg-primary text-white py-4 rounded-xl font-black text-[10px] tracking-widest shadow-2xl">ACHETER</button>
                </div>
                <img src={book.image} alt={book.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-white text-lg truncate group-hover:text-primary transition-colors leading-tight">{book.title}</h3>
                <p className="text-white/30 text-[10px] font-black tracking-widest uppercase mb-1">{book.author}</p>
                <p className="text-primary font-black text-sm">{book.price}</p>
              </div>
            </div>
          ))}
        </section>

        <div className="mt-32 flex justify-center">
          <button className="flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 px-12 py-5 rounded-2xl text-white text-xs font-black tracking-[0.3em] uppercase transition-all group">
            Charger plus de livres
            <span className="material-symbols-outlined text-sm group-hover:translate-y-2 transition-transform">expand_more</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default EBooks;
