import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from "react-router-dom"
import './App.css';
import Header from './Compenants/Header';
import Footer from './Compenants/Footer';
import Accueil from './Page/Accueil';
import Participer from './Page/Participer';
import Faq from './Page/Faq';
import About from './Page/A_Propos';
import Connexion from './Page/Connexion';
import A_VENIR from './Page/A_Venir';
import Inscription from './Page/Inscription';
import MentionsLegales from './Page/Legal/MentionsLegales';
import Confidentialite from './Page/Legal/Confidentialite';
import { ConsentProvider } from './Compenants/Cookies/ConsentContext';
import CookieBanner from './Compenants/Cookies/CookieBanner';

const TITLES = {
  '/': 'Ciné Action Festival · Courts métrages d\'action',
  '/participer': 'Participer · Ciné Action Festival',
  '/faq': 'Questions fréquentes · Ciné Action Festival',
  '/about': 'Le festival · Ciné Action Festival',
  '/inscription': 'Inscription · Ciné Action Festival',
  '/connexion': 'Connexion · Ciné Action Festival',
  '/a_venir': 'Contact · Ciné Action Festival',
  '/mentions-legales': 'Mentions légales · Ciné Action Festival',
  '/confidentialite': 'Politique de confidentialité · Ciné Action Festival',
  '/mot-de-passe-oublie': 'Mot de passe oublié · Ciné Action Festival',
};

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] || 'Page introuvable · Ciné Action Festival';
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // Lien vers une ancre d'une autre page (/confidentialite#alerte) : le routeur ne fait pas défiler tout seul.
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView();
  }, [pathname, hash]);

  return null;
}

function NotFound() {
  return (
    <main id="contenu" className="wrap py-24 lg:py-36">
      <h1 className="display text-[clamp(4rem,14vw,12rem)]">Coupez !</h1>
      <p className="mt-6 max-w-prose text-xl leading-relaxed text-mute">
        Cette page n'existe pas, ou elle a été déplacée.
      </p>
      <Link to="/" className="btn-primary mt-10">
        Retour à l'accueil
      </Link>
    </main>
  );
}

function App() {
  return (
    <ConsentProvider>
      <RouteEffects />
      <CookieBanner />
      <Header />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path='/participer' element={<Participer />} />
        <Route path='/faq' element={<Faq />} />
        <Route path='/about' element={<About />} />
        <Route path='/inscription' element={<Inscription />} />
        <Route path='/connexion' element={<Connexion />} />
        <Route path='/a_venir' element={<A_VENIR />} />
        <Route path='/mentions-legales' element={<MentionsLegales />} />
        <Route path='/confidentialite' element={<Confidentialite />} />
        <Route
          path='/mot-de-passe-oublie'
          element={<A_VENIR title="Mot de passe oublié" lead="La réinitialisation du mot de passe en ligne arrive bientôt." />}
        />
        <Route path='*' element={<NotFound />} />
      </Routes>
      <Footer />
    </ConsentProvider>
  );
}

export default App;
