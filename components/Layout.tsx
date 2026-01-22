
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const isDarkPage = true; // Most pages are dark by design

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 glass-effect border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="size-10 bg-primary flex items-center justify-center rounded-lg shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-white text-2xl">diamond</span>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight uppercase text-white">
              ICE <span className="font-light opacity-80">Hub</span>
            </h1>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link 
              to="/photography" 
              className={`text-xs font-bold tracking-widest uppercase transition-colors hover:text-primary ${location.pathname === '/photography' ? 'text-primary' : 'text-white/60'}`}
            >
              PHOTOGRAPHIE
            </Link>
            <Link 
              to="/instruments" 
              className={`text-xs font-bold tracking-widest uppercase transition-colors hover:text-primary ${location.pathname === '/instruments' ? 'text-primary' : 'text-white/60'}`}
            >
              INSTRUMENTS
            </Link>
            <Link 
              to="/ebooks" 
              className={`text-xs font-bold tracking-widest uppercase transition-colors hover:text-primary ${location.pathname === '/ebooks' ? 'text-primary' : 'text-white/60'}`}
            >
              EBOOKS
            </Link>
          </nav>

          <div className="flex items-center gap-5">
            <button className="hidden sm:flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white text-xs font-bold hover:bg-blue-600 transition-all shadow-lg shadow-primary/25">
              <span className="material-symbols-outlined text-sm">login</span>
              CONNEXION
            </button>
            <div className="size-10 rounded-full border border-white/20 bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/id/64/100/100')` }}></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-background-dark text-white pt-20 pb-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="size-8 bg-primary flex items-center justify-center rounded-lg">
                <span className="material-symbols-outlined text-white text-xl">diamond</span>
              </div>
              <span className="text-lg font-extrabold tracking-tight">ICE HUB</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Une plateforme immersive pour les esprits curieux et les esthètes en quête d'excellence visuelle et sonore.
            </p>
            <div className="flex gap-4">
              <a href="#" className="size-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white/60 hover:text-white">
                <span className="material-symbols-outlined text-sm">share</span>
              </a>
              <a href="#" className="size-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white/60 hover:text-white">
                <span className="material-symbols-outlined text-sm">camera_alt</span>
              </a>
              <a href="#" className="size-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white/60 hover:text-white">
                <span className="material-symbols-outlined text-sm">headphones</span>
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-6">Univers</h5>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/photography" className="hover:text-white transition-colors">Photographie Fine Art</Link></li>
              <li><Link to="/instruments" className="hover:text-white transition-colors">Instruments d'Exception</Link></li>
              <li><Link to="/ebooks" className="hover:text-white transition-colors">Édition eBooks</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Masterclasses</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-6">Communauté</h5>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Forum des membres</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Événements Live</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Collaborations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog ICE</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-6">Légal</h5>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Conditions Générales</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Nous Contacter</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 font-bold tracking-[0.2em] uppercase">
          <span>© 2024 ICE HUB EXPERIENCE. TOUS DROITS RÉSERVÉS.</span>
          <div className="flex gap-10">
            <span>DESIGNED WITH PASSION</span>
            <span>ICE AESTHETICS</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
