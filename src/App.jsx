import { useEffect } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom"
import Header from './Components/Header';
import Footer from './Components/Footer';
import Accueil from './Page/Accueil';
import Participer from './Page/Participer';
import Faq from './Page/Faq';
import Galerie from './Page/Galerie';
import About from './Page/A_Propos';
import Connexion from './Page/Connexion';
import Contact from './Page/Contact';
import Inscription from './Page/Inscription';
import MentionsLegales from './Page/Legal/MentionsLegales';
import Confidentialite from './Page/Legal/Confidentialite';
import Programme from './Page/Programme';
import Selection from './Page/Selection';
import Actualites from './Page/Actualites';
import Article from './Page/Actualites/Article';
import OfflineNotice from './Components/OfflineNotice';
import { findArticle } from './content/news';
import { ConsentProvider } from './Components/Cookies/ConsentContext';
import CookieBanner from './Components/Cookies/CookieBanner';
import { NOT_FOUND_TITLE, PAGES, articlePage } from './seo';

function pageMeta(pathname) {
  const route = pathname.replace(/(.)\/$/, '$1');
  if (PAGES[route]) return PAGES[route];
  const article = route.startsWith('/actualites/') && findArticle(route.slice('/actualites/'.length));
  return article ? articlePage(article) : null;
}

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const page = pageMeta(pathname);
    document.title = page ? page.title : NOT_FOUND_TITLE;
    const description = document.querySelector('meta[name="description"]');
    if (description && page) description.setAttribute('content', page.description);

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
      <OfflineNotice />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path='/programme' element={<Programme />} />
        <Route path='/selection' element={<Selection />} />
        <Route path='/participer' element={<Participer />} />
        <Route path='/actualites' element={<Actualites />} />
        <Route path='/actualites/:slug' element={<Article notFound={<NotFound />} />} />
        <Route path='/galerie' element={<Galerie />} />
        <Route path='/faq' element={<Faq />} />
        <Route path='/about' element={<About />} />
        <Route path='/inscription' element={<Inscription />} />
        <Route path='/connexion' element={<Connexion />} />
        <Route path='/contact' element={<Contact />} />
        {/* Ancienne adresse de la page Contact. */}
        <Route path='/a_venir' element={<Navigate to="/contact" replace />} />
        <Route path='/mentions-legales' element={<MentionsLegales />} />
        <Route path='/confidentialite' element={<Confidentialite />} />
        <Route
          path='/mot-de-passe-oublie'
          element={
            <Contact
              title="Mot de passe oublié"
              lead="La réinitialisation du mot de passe en ligne arrive bientôt."
            />
          }
        />
        <Route path='*' element={<NotFound />} />
      </Routes>
      <Footer />
    </ConsentProvider>
  );
}

export default App;
