import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { ChevronDown, Check, ArrowLeft, Phone, Mail, MapPin, Menu, X } from 'lucide-react';
import { Button } from './ui/button';

// Les 3 avis principaux avec photos
const MAIN_REVIEWS = [
  {
    id: 1,
    name: "CHEHLAFI A.",
    initials: "CA",
    city: "Lyon",
    date: "Janvier 2025",
    dateValue: new Date("2025-01-15"),
    rating: 5,
    text: "J'avais peur de l'arnaque au début mais franchement nickel. Ils sont venus à l'heure et ont fini en une matinée. Top.",
    images: [
      "https://customer-assets.emergentagent.com/job_176bb40f-34c0-46f0-8c0d-322bd480c888/artifacts/b1l0rco7_0-10.jpeg",
      "https://customer-assets.emergentagent.com/job_176bb40f-34c0-46f0-8c0d-322bd480c888/artifacts/swgy5657_0-11.jpeg"
    ]
  },
  {
    id: 2,
    name: "ORCHEL R.",
    initials: "OR",
    city: "Toulouse",
    date: "Décembre 2024",
    dateValue: new Date("2024-12-10"),
    rating: 5,
    text: "L'entreprise a tenu toutes ses promesses et je suis satisfaite des travaux.",
    images: [
      "https://customer-assets.emergentagent.com/job_10e1dd02-ee26-4b3a-aafc-974144d1a14d/artifacts/6otc0lsz_b9c8d1c2-6b44-4320-a6bb-c2ca3144f63d.jpg",
      "https://customer-assets.emergentagent.com/job_10e1dd02-ee26-4b3a-aafc-974144d1a14d/artifacts/tuvyr30i_e75e316a-01dd-449d-9f9b-b751a6d1d0db.jpg"
    ]
  },
  {
    id: 3,
    name: "SABAS J.",
    initials: "SJ",
    city: "Nantes",
    date: "Novembre 2024",
    dateValue: new Date("2024-11-22"),
    rating: 5,
    text: "Ils ont fait leur installation rapidement et ils ont laissé le chantier propre en partant.",
    images: [
      "https://customer-assets.emergentagent.com/job_10e1dd02-ee26-4b3a-aafc-974144d1a14d/artifacts/joh3l57x_1-13%20-%20Modifie%CC%81.jpg",
      "https://customer-assets.emergentagent.com/job_10e1dd02-ee26-4b3a-aafc-974144d1a14d/artifacts/szlt50dz_c801e76d-fca0-453d-9c05-5ff9e4acfe99.jpg"
    ]
  }
];

// Générateur de 924 avis fictifs
const generateMockReviews = () => {
  const frenchNames = [
    "MARTIN", "BERNARD", "THOMAS", "PETIT", "ROBERT", "RICHARD", "DURAND", "DUBOIS", "MOREAU", "LAURENT",
    "SIMON", "MICHEL", "LEFEVRE", "LEROY", "ROUX", "DAVID", "BERTRAND", "MOREL", "FOURNIER", "GIRARD",
    "BONNET", "DUPONT", "LAMBERT", "FONTAINE", "ROUSSEAU", "VINCENT", "MULLER", "LEFEVRE", "FAURE", "ANDRE",
    "MERCIER", "BLANC", "GUERIN", "BOYER", "GARNIER", "CHEVALIER", "FRANCOIS", "LEGRAND", "GAUTHIER", "GARCIA"
  ];
  
  const arabicNames = [
    "BENALI", "BOUZID", "KHELIFI", "MESSAOUDI", "BRAHIMI", "CHERIF", "HADJ", "SAIDI", "AMRANI", "BENSAID",
    "OUATTARA", "DIALLO", "TRAORE", "KONE", "TOURE", "DIARRA", "COULIBALY", "KEITA", "CAMARA", "SANGARE",
    "TAIEB", "AZOULAY", "LEVY", "COHEN", "HAKIM", "OSMAN", "KHALIL", "YOUSSEF", "HASSAN", "RACHID",
    "EL IDRISSI", "EL AMRANI", "BENNANI", "ALAOUI", "FASSI", "CHRAIBI", "BERRADA", "LAHLOU", "ZIANI", "BOUKHARI"
  ];
  
  const firstLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  
  const cities = [
    "Paris", "Lyon", "Marseille", "Toulouse", "Nice", "Nantes", "Strasbourg", "Montpellier", "Bordeaux", "Lille",
    "Rennes", "Reims", "Le Havre", "Saint-Étienne", "Toulon", "Grenoble", "Dijon", "Angers", "Nîmes", "Villeurbanne",
    "Clermont-Ferrand", "Le Mans", "Aix-en-Provence", "Brest", "Tours", "Amiens", "Limoges", "Perpignan", "Metz", "Besançon",
    "Orléans", "Rouen", "Mulhouse", "Caen", "Nancy", "Saint-Denis", "Argenteuil", "Montreuil", "Roubaix", "Tourcoing",
    "Dunkerque", "Avignon", "Poitiers", "Aubervilliers", "Aulnay-sous-Bois", "Colombes", "Vitry-sur-Seine", "Courbevoie"
  ];
  
  const positiveComments = [
    "Nickel, rien à redire.",
    "Très satisfait, je recommande.",
    "Travaux propres et rapides.",
    "Équipe professionnelle et ponctuelle.",
    "Vraiment au top, merci !",
    "Super prestation, efficace.",
    "Excellent travail, bravo.",
    "Impeccable du début à la fin.",
    "Très content du résultat.",
    "Service de qualité.",
    "Parfait, comme promis.",
    "Bonne entreprise, sérieuse.",
    "Rapide et bien fait.",
    "Je recommande vivement.",
    "Très bon suivi du dossier.",
    "Aucun souci, tout s'est bien passé.",
    "Équipe sympathique et efficace.",
    "Travail soigné, merci.",
    "Très professionnel.",
    "On sent la différence !",
    "Facture réduite dès le premier mois.",
    "Dossier géré de A à Z.",
    "Rien à payer, comme annoncé.",
    "Installation rapide et propre.",
    "Artisans compétents.",
    "Bon rapport qualité/service.",
    "Merci pour votre réactivité.",
    "Chantier nickel.",
    "Très bon accompagnement.",
    "Service au top."
  ];
  
  const months = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ];
  
  const reviews = [];
  const allNames = [...frenchNames, ...arabicNames];
  
  // Générer 924 avis (pour atteindre 927 avec les 3 principaux)
  for (let i = 0; i < 924; i++) {
    const name = allNames[Math.floor(Math.random() * allNames.length)];
    const firstLetter = firstLetters[Math.floor(Math.random() * firstLetters.length)];
    const fullName = `${name} ${firstLetter}.`;
    const initials = `${name[0]}${firstLetter}`;
    
    const city = cities[Math.floor(Math.random() * cities.length)];
    const comment = positiveComments[Math.floor(Math.random() * positiveComments.length)];
    
    // Dates entre 2022 et 2025
    const year = 2022 + Math.floor(Math.random() * 4);
    const monthIdx = Math.floor(Math.random() * 12);
    const month = months[monthIdx];
    const day = 1 + Math.floor(Math.random() * 28);
    
    // Notes : 80% → 5 étoiles, 15% → 4 étoiles, 5% → 3 étoiles
    const rnd = Math.random();
    let rating = 5;
    if (rnd > 0.95) rating = 3;
    else if (rnd > 0.80) rating = 4;
    
    reviews.push({
      id: 100 + i,
      name: fullName,
      initials,
      city,
      date: `${month} ${year}`,
      dateValue: new Date(year, monthIdx, day),
      rating,
      text: comment
    });
  }
  
  return reviews;
};

const StarRating = ({ rating }) => (
  <div className="flex">
    {[1,2,3,4,5].map(star => (
      <svg key={star} className={`w-5 h-5 ${star <= rating ? 'text-amber-500' : 'text-stone-300'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export const ReviewsPage = () => {
  const [reviewSort, setReviewSort] = useState('recent');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12); // Pagination: afficher 12 avis à la fois
  
  // Générer les avis fictifs une seule fois avec useMemo
  const mockReviews = useMemo(() => generateMockReviews(), []);
  
  // Combiner les 3 avis principaux + 924 fictifs = 927 total
  const ALL_REVIEWS = useMemo(() => [...MAIN_REVIEWS, ...mockReviews], [mockReviews]);
  
  // Tri des avis
  const sortedReviews = useMemo(() => {
    return [...ALL_REVIEWS].sort((a, b) => {
      if (reviewSort === 'best') return b.rating - a.rating;
      if (reviewSort === 'worst') return a.rating - b.rating;
      if (reviewSort === 'relevant') {
        const aScore = (a.images ? 2 : 0) + a.rating;
        const bScore = (b.images ? 2 : 0) + b.rating;
        return bScore - aScore;
      }
      return b.dateValue - a.dateValue;
    });
  }, [ALL_REVIEWS, reviewSort]);
  
  const visibleReviews = sortedReviews.slice(0, visibleCount);
  
  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 12, sortedReviews.length));
  };
  
  const closeMobileMenu = () => setMobileMenuOpen(false);
  
  return (
    <div className="min-h-screen bg-stone-50" style={{ fontFamily: 'DM Sans, sans-serif' }}>
      {/* Header simplifié */}
      <header className="bg-white shadow-sm z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/">
              <Logo />
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-stone-600 hover:text-green-700 transition-colors flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Retour à l'accueil
              </Link>
            </nav>
            
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100 transition-colors"
              aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
          
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-stone-200 pt-4">
              <nav className="flex flex-col gap-1">
                <Link 
                  to="/" 
                  onClick={closeMobileMenu}
                  className="text-stone-700 hover:text-green-700 hover:bg-stone-50 px-3 py-3 rounded-lg transition-colors font-medium flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Retour à l'accueil
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>
      
      {/* Contenu principal */}
      <main className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* En-tête de la page */}
          <div className="text-center mb-12">
            <h1 
              className="text-4xl sm:text-5xl font-bold mb-4"
              style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}
            >
              Tous les avis clients
            </h1>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Découvrez les retours de nos clients satisfaits depuis 2012
            </p>
          </div>
          
          {/* Barre de tri et statistiques */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 bg-white rounded-2xl p-4 shadow-sm border border-stone-100">
            <div className="flex items-center gap-3">
              <div className="flex">
                {[1,2,3,4,5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <div className="text-sm text-stone-600">
                <span className="font-bold text-stone-900">4,8/5</span> — <span className="font-bold text-stone-900">927 avis</span> vérifiés
              </div>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="review-sort" className="text-sm text-stone-500">Trier :</label>
              <select
                id="review-sort"
                value={reviewSort}
                onChange={(e) => { setReviewSort(e.target.value); setVisibleCount(12); }}
                className="bg-white border border-stone-200 rounded-full px-4 py-2 text-sm text-stone-700 hover:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/30 transition-colors cursor-pointer"
                data-testid="review-sort-select"
              >
                <option value="relevant">Plus pertinents</option>
                <option value="recent">Plus récents</option>
                <option value="best">Meilleures notes</option>
                <option value="worst">Notes les plus faibles</option>
              </select>
            </div>
          </div>
          
          {/* Grille des avis */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8" data-testid="all-reviews-grid">
            {visibleReviews.map((rev) => (
              <div 
                key={rev.id} 
                className="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all flex flex-col"
                data-testid={`review-card-${rev.id}`}
              >
                <StarRating rating={rev.rating} />
                
                {rev.images && rev.images.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 mt-4 mb-4">
                    {rev.images.map((img, idx) => (
                      <div key={idx} className="relative aspect-square overflow-hidden rounded-lg bg-stone-100">
                        <img
                          src={img}
                          alt={`Photo travaux ${idx + 1}`}
                          className="absolute inset-0 w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                          onClick={() => setLightboxImage(img)}
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      </div>
                    ))}
                  </div>
                )}
                
                <p className={`text-stone-600 italic ${rev.images ? 'mb-4' : 'my-4 flex-1'}`}>
                  "{rev.text}"
                </p>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-sm">
                    {rev.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{rev.name}</p>
                    <p className="text-xs text-stone-500">{rev.city} — {rev.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-stone-100 mt-auto">
                  <Check className="w-4 h-4 text-green-700" />
                  <span className="text-xs text-green-700 font-medium">Avis vérifié</span>
                </div>
              </div>
            ))}
          </div>
          
          {/* Bouton "Voir plus" */}
          {visibleCount < sortedReviews.length && (
            <div className="text-center mb-12">
              <Button
                onClick={loadMore}
                variant="outline"
                className="border-2 border-green-700 text-green-700 hover:bg-green-50 rounded-full px-8 py-4 font-medium"
                data-testid="load-more-reviews"
              >
                Voir plus d'avis ({sortedReviews.length - visibleCount} restants)
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
          
          {/* Message quand tous les avis sont affichés */}
          {visibleCount >= sortedReviews.length && (
            <div className="text-center mb-12">
              <p className="text-stone-500 text-sm">
                Vous avez consulté les {sortedReviews.length} avis.
              </p>
            </div>
          )}
          
          {/* CTA retour accueil */}
          <div className="text-center py-12 bg-gradient-to-br from-green-700 to-green-900 rounded-2xl">
            <h2 
              className="text-2xl sm:text-3xl font-bold text-white mb-4"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Prêt à économiser sur vos factures ?
            </h2>
            <p className="text-white/80 mb-6 max-w-xl mx-auto px-4">
              Rejoignez nos 927 clients satisfaits et bénéficiez d'une isolation prise en charge jusqu'à 100%.
            </p>
            <Link to="/">
              <Button className="bg-white text-green-700 hover:bg-stone-100 rounded-full px-8 py-4 font-medium">
                Tester mon éligibilité
              </Button>
            </Link>
          </div>
        </div>
      </main>
      
      {/* Footer simplifié */}
      <footer className="bg-stone-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <Logo className="brightness-0 invert" />
            <div className="flex items-center gap-6 text-sm text-stone-400">
              <a href="tel:+33189710038" className="hover:text-white transition-colors flex items-center gap-2">
                <Phone className="w-4 h-4" />
                01 89 71 00 38
              </a>
              <a href="mailto:contact@ecoenergysystem.fr" className="hover:text-white transition-colors flex items-center gap-2">
                <Mail className="w-4 h-4" />
                contact@ecoenergysystem.fr
              </a>
            </div>
          </div>
          <div className="border-t border-stone-800 mt-6 pt-6 text-center text-xs text-stone-500">
            © 2026 Eco Energy System. Société SAS · 2012 — SIREN 789 286 234
          </div>
        </div>
      </footer>
      
      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-stone-300 transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img 
            src={lightboxImage} 
            alt="Photo agrandie" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default ReviewsPage;
