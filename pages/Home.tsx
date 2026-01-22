
import React from 'react';
import { Link } from 'react-router-dom';

const UNIVERSES = [
  {
    id: 'photo',
    title: "Photographie d'Art",
    subtitle: 'Vision Artistique',
    description: "L'instant capturé à travers le prisme de l'émotion pure et de la composition géométrique.",
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1000',
    link: '/photography',
    tag: 'EXPLORER'
  },
  {
    id: 'instruments',
    title: "Instruments d'Exception",
    subtitle: 'Lutherie de Prestige',
    description: "Le son comme matière première. Une sélection d'instruments rares pour virtuoses et collectionneurs.",
    image: 'https://images.unsplash.com/photo-1520522158491-3a9228eaa562?auto=format&fit=crop&q=80&w=1000',
    link: '/instruments',
    tag: 'DÉCOUVRIR'
  },
  {
    id: 'ebooks',
    title: "Édition eBooks",
    subtitle: 'Savoir Numérique',
    description: "La pensée et la fiction sublimées par une interface de lecture innovante et immersive.",
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1000',
    link: '/ebooks',
    tag: 'LIRE'
  }
];

const Home: React.FC = () => {
  return (
    <div className="bg-background-dark">
      {/* Hero */}
      <section className="relative h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background-dark/40 to-background-dark z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-20 max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <div className="space-y-4">
            <span className="text-primary font-bold tracking-[0.4em] uppercase text-xs block">Bienvenue dans l'univers ICE</span>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight text-white">
              Une expérience visuelle,<br/> sonore et intellectuelle
            </h1>
            <p className="text-lg md:text-xl text-white/60 font-light max-w-2xl mx-auto">
              Explorez nos univers dédiés à la photographie d'art, aux instruments d'exception et à la littérature numérique de pointe.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <button className="min-w-[240px] h-16 bg-primary text-white font-bold rounded-xl hover:scale-105 transition-all shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 tracking-widest text-xs">
              EXPLORER L'UNIVERS
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            <Link to="/contact" className="min-w-[240px] h-16 bg-white/5 hover:bg-white/10 backdrop-blur-md text-white font-bold rounded-xl transition-all border border-white/10 flex items-center justify-center gap-2 tracking-widest text-xs">
              EN SAVOIR PLUS
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4 opacity-40">
          <span className="text-[10px] tracking-[0.5em] font-bold text-white">DÉCOUVRIR</span>
          <div className="w-px h-16 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </section>

      {/* Universes Selection */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
          <div className="space-y-4 border-l-4 border-primary pl-8">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Nos Univers</h2>
            <p className="text-white/50 max-w-md text-lg font-light leading-relaxed">
              Sélectionnez votre domaine de prédilection pour accéder à nos contenus exclusifs et nos collections privées.
            </p>
          </div>
          <button className="group flex items-center gap-3 text-xs font-black text-primary tracking-[0.2em] uppercase">
            Voir tout le catalogue
            <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">east</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {UNIVERSES.map((u) => (
            <Link key={u.id} to={u.link} className="group relative aspect-[3/4.5] rounded-2xl overflow-hidden cursor-pointer shadow-2xl transition-transform duration-500 hover:-translate-y-2">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" style={{ backgroundImage: `url(${u.image})` }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/30 to-transparent"></div>
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <span className="text-primary font-bold text-[10px] tracking-[0.3em] mb-3 uppercase">{u.subtitle}</span>
                <h4 className="text-3xl font-bold text-white mb-4 leading-tight">{u.title}</h4>
                <p className="text-white/60 text-sm mb-8 line-clamp-2 leading-relaxed font-light">{u.description}</p>
                <div className="w-fit px-8 py-3 bg-primary text-white text-[10px] font-black rounded-lg tracking-[0.2em] flex items-center gap-3 opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  {u.tag} <span className="material-symbols-outlined text-sm">open_in_new</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Immersive CTA */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[3rem] bg-primary px-10 py-24 text-center shadow-3xl shadow-primary/20">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 size-[30rem] rounded-full bg-white/10 blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 size-[30rem] rounded-full bg-background-dark/30 blur-[100px]"></div>
          
          <div className="relative z-10 space-y-10 max-w-3xl mx-auto">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight">Prêt à commencer<br/> l'aventure ?</h2>
              <p className="text-white/80 text-lg md:text-xl font-light">
                Rejoignez une communauté de passionnés et accédez à des contenus exclusifs, des avant-premières et des Masterclasses uniques.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="w-full sm:w-auto px-12 h-16 bg-white text-primary font-black rounded-xl hover:bg-slate-50 transition-all shadow-xl text-xs tracking-[0.2em]">
                CRÉER UN COMPTE
              </button>
              <button className="w-full sm:w-auto px-12 h-16 bg-primary/20 border border-white/30 text-white font-black rounded-xl hover:bg-primary/40 transition-all text-xs tracking-[0.2em]">
                REJOINDRE LA NEWSLETTER
              </button>
            </div>
            <p className="text-white/50 text-[10px] tracking-[0.5em] uppercase font-bold">Inscrivez-vous gratuitement dès aujourd'hui</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
