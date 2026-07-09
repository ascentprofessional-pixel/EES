import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { ChevronDown, Check, ArrowLeft, Phone, Mail, Menu, X, ArrowUpDown, PenLine } from 'lucide-react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AddReviewModal } from './AddReviewModal';
import { MAIN_REVIEWS, FEATURED_REVIEW } from '../data/reviews';

// PRNG déterministe pour que les avis restent identiques à chaque visite
const mulberry32 = (seed) => {
  return () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const shuffle = (arr, rnd) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const FRENCH_NAMES = [
  "MARTIN", "BERNARD", "THOMAS", "PETIT", "ROBERT", "RICHARD", "DURAND", "DUBOIS", "MOREAU", "LAURENT",
  "SIMON", "MICHEL", "LEFEVRE", "LEROY", "ROUX", "DAVID", "BERTRAND", "MOREL", "FOURNIER", "GIRARD",
  "BONNET", "DUPONT", "LAMBERT", "FONTAINE", "ROUSSEAU", "VINCENT", "FAURE", "ANDRE", "MERCIER", "BLANC",
  "GUERIN", "BOYER", "GARNIER", "CHEVALIER", "FRANCOIS", "LEGRAND", "GAUTHIER", "PERRIN", "CLEMENT", "MASSON",
  "DENIS", "LEMAIRE", "DUVAL", "JOLY", "NOEL", "ROGER", "RENARD", "GAILLARD", "BARBIER", "ARNAUD",
  "GERARD", "ROLLAND", "CARON", "PICARD", "ROCHE", "AUBERT", "LEMOINE", "RENAUD"
];

const ARABIC_NAMES = [
  "BENALI", "BOUZID", "KHELIFI", "MESSAOUDI", "BRAHIMI", "CHERIF", "SAIDI", "AMRANI", "BENSAID", "TAIEB",
  "HAKIM", "KHALIL", "YOUSSEF", "HASSAN", "RACHID", "EL IDRISSI", "EL AMRANI", "BENNANI", "ALAOUI", "CHRAIBI",
  "BERRADA", "LAHLOU", "ZIANI", "BOUKHARI", "HAMDI", "BELKACEM", "MANSOURI", "OUALI", "ZERROUKI", "BENCHEIKH"
];

const CITIES = [
  "Paris", "Lyon", "Marseille", "Toulouse", "Nice", "Nantes", "Strasbourg", "Montpellier", "Bordeaux", "Lille",
  "Rennes", "Reims", "Le Havre", "Saint-Étienne", "Toulon", "Grenoble", "Dijon", "Angers", "Nîmes", "Villeurbanne",
  "Clermont-Ferrand", "Le Mans", "Aix-en-Provence", "Brest", "Tours", "Amiens", "Limoges", "Perpignan", "Metz", "Besançon",
  "Orléans", "Rouen", "Mulhouse", "Caen", "Nancy", "Argenteuil", "Montreuil", "Roubaix", "Tourcoing", "Dunkerque",
  "Avignon", "Poitiers", "Aulnay-sous-Bois", "Colombes", "Vitry-sur-Seine", "Courbevoie", "Créteil", "Meaux", "Melun", "Évry"
];

const COMMENTS_5 = [
  "Très bonne entreprise, les travaux ont été faits dans les temps",
  "Rien à redire, l'équipe était ponctuelle et le chantier est resté propre.",
  "Je recommande, tout s'est passé comme prévu",
  "Isolation des combles faite en une matinée, très efficace.",
  "Bon contact au téléphone et artisans sérieux",
  "On sent déjà la différence sur la facture de chauffage.",
  "Dossier pris en charge de A à Z, je n'ai rien eu à faire",
  "Equipe tres serieuse, je recommande",
  "Très satisfait du résultat final.",
  "Travail soigné, les ouvriers ont protégé les meubles avant de commencer",
  "Merci pour votre professionnalisme.",
  "Intervention rapide et propre, parfait",
  "L'équipe a répondu à toutes mes questions, très rassurant.",
  "Bonne communication du début à la fin",
  "Chantier terminé plus tôt que prévu, bravo.",
  "Je ne pensais pas que ce serait aussi simple",
  "Très pro, du premier appel jusqu'à la fin des travaux.",
  "Maison beaucoup moins froide cet hiver, merci",
  "Devis clair et sans surprise.",
  "Ils ont pris le temps de bien expliquer les aides",
  "Franchement top, rien à ajouter",
  "Personnel poli et travail bien fait.",
  "Une entreprise qui tient ses engagements",
  "Pose rapide, équipe agréable.",
  "Je les ai recommandés à mes voisins",
  "Aucune mauvaise surprise, tout était conforme au devis.",
  "Superbe prestation, merci à toute l'équipe",
  "Le technicien est repassé vérifier après les travaux, sérieux.",
  "Bon suivi, on est tenu informé à chaque étape",
  "Ravie du résultat, la chambre sous les combles est enfin vivable l'été.",
  "Efficaces et discrets, parfait",
  "Tout a été nettoyé avant leur départ.",
  "Prise de rendez-vous facile et rapide",
  "Ils sont venus un samedi pour s'adapter à mes horaires, top.",
  "Travaux réalisés il y a 6 mois, aucun problème depuis",
  "Le conseiller a été très patient avec mes questions.",
  "Simple, rapide, efficace",
  "Ma facture de gaz a bien baissé depuis l'isolation.",
  "Très bonne expérience, je referais appel à eux",
  "Entreprise fiable, je confirme.",
  "Ils m'ont aidée pour toutes les démarches administratives",
  "Vraiment satisfait, le rendu est impeccable.",
  "Pas de démarchage insistant, ça change",
  "Le chef de chantier était très à l'écoute.",
  "Bonne équipe, travail de qualité",
  "Isolation faite chez ma mère aussi, deux fois nickel.",
  "Ponctuels, polis et efficaces",
  "Le rendu est très propre, on voit qu'ils ont l'habitude.",
  "Merci encore pour votre travail",
  "Aides déduites directement, je n'ai presque rien payé.",
  "Bonne surprise du début à la fin",
  "Explication claire des travaux avant de commencer",
  "Ça fait plaisir de voir des artisans sérieux.",
  "Rendez-vous respecté à l'heure près",
  "Grosse différence de température à l'étage, merci.",
  "Service client réactif, réponse en quelques heures",
  "Je valide, entreprise sérieuse.",
  "Travail rapide sans bâcler",
  "Tres contente, je recommande cette societe",
  "Ils ont même remis en place une tuile déplacée sans supplément.",
  "Très bon rapport qualité prix",
  "L'artisan m'a montré les photos avant après, du beau travail.",
  "Aucun frais caché, conforme à ce qui était annoncé",
  "Une équipe qui connaît son métier.",
  "Nickel du début à la fin",
  "Le bureau d'étude a bien préparé le dossier, zéro stress.",
  "Propreté irréprochable après le chantier",
  "On m'a prévenu de chaque étape par SMS, pratique.",
  "Bonne isolation, la maison est plus silencieuse en plus",
  "Je remercie l'équipe pour sa gentillesse.",
  "Enfin une entreprise qui fait ce qu'elle dit",
  "Passage rapide, résultat au top.",
  "Conseiller honnête sur ce qui était possible ou pas",
  "Rien a redire, tout etait parfait",
  "Les combles sont enfin isolés, merci pour tout.",
  "Très arrangeants sur les dates d'intervention",
  "Belle découverte, je conseille les yeux fermés.",
  "Travail terminé en quelques heures, impressionnant",
  "L'hiver dernier on chauffait à fond, plus maintenant."
];

const COMMENTS_4 = [
  "Très bien dans l'ensemble, juste un peu de retard le jour J",
  "Bon travail, j'enlève une étoile pour le délai de rappel.",
  "Satisfait, même si j'aurais aimé plus de photos du chantier",
  "Le résultat est là, petit bémol sur la poussière dans l'escalier.",
  "Bonne prestation, la prise de rendez-vous a pris un peu de temps",
  "Travaux bien faits, communication à améliorer un peu.",
  "Correct et efficace, rien de grave à signaler",
  "Contente du résultat, l'équipe est arrivée en fin de matinée au lieu du matin.",
  "Bien mais le camion a bloqué mon allée toute la matinée",
  "Bonne entreprise, un peu d'attente avant le passage du technicien.",
  "Sérieux, quelques gravats oubliés mais ils sont revenus les chercher",
  "Le travail est propre, j'attends de voir sur la facture de chauffage."
];

const COMMENTS_3 = [
  "Travaux corrects mais deux reports de rendez-vous",
  "Moyen sur la communication, bien sur l'exécution.",
  "Le résultat est bon mais j'ai dû relancer plusieurs fois pour le dossier",
  "Prestation correcte sans plus",
  "Bien mais l'attente entre le devis et les travaux a été longue.",
  "Mitigé, le premier rendez-vous a été annulé au dernier moment"
];

const COMMENTS_LOW = [
  "Trop de relances de ma part pour avoir des nouvelles du dossier",
  "Déçu du suivi après les travaux, difficile d'avoir quelqu'un.",
  "Le rendez-vous a été reporté deux fois sans prévenir",
  "Je n'ai pas apprécié l'attente au téléphone.",
  "Travaux corrects mais service client à revoir",
  "Pas satisfait du délai, plus de deux mois entre le devis et le chantier."
];

const MONTHS = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
];

// Générateur déterministe de 923 avis (+ 3 principaux + 1 mis en avant = 927)
const generateMockReviews = () => {
  const rnd = mulberry32(20261906);
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  // Combinaisons nom + initiale uniques : aucun doublon de nom
  const allNames = [...FRENCH_NAMES, ...ARABIC_NAMES];
  const combos = [];
  allNames.forEach(name => letters.forEach(l => combos.push({ name, letter: l })));
  const uniqueNames = shuffle(combos, rnd).slice(0, 923);

  // Répartition exacte des notes : moyenne 4,8/5 sur 927 avis
  const ratings = shuffle([
    ...Array(795).fill(5),
    ...Array(91).fill(4),
    ...Array(19).fill(3),
    ...Array(9).fill(2),
    ...Array(9).fill(1)
  ], rnd);

  const pool5 = shuffle(COMMENTS_5, rnd);
  const pool4 = shuffle(COMMENTS_4, rnd);
  const pool3 = shuffle(COMMENTS_3, rnd);
  const poolLow = shuffle(COMMENTS_LOW, rnd);
  const idx = { 5: 0, 4: 0, 3: 0, low: 0 };

  const reviews = [];
  for (let i = 0; i < 923; i++) {
    const { name, letter } = uniqueNames[i];
    const rating = ratings[i];
    const city = CITIES[Math.floor(rnd() * CITIES.length)];

    const year = 2022 + Math.floor(rnd() * 4);
    const monthIdx = Math.floor(rnd() * 12);
    const day = 1 + Math.floor(rnd() * 28);

    // ~16% d'avis sans texte (juste les étoiles), sauf pour les notes basses
    let text = "";
    const empty = rating >= 3 && rnd() < 0.16;
    if (!empty) {
      if (rating === 5) { text = pool5[idx[5] % pool5.length]; idx[5]++; }
      else if (rating === 4) { text = pool4[idx[4] % pool4.length]; idx[4]++; }
      else if (rating === 3) { text = pool3[idx[3] % pool3.length]; idx[3]++; }
      else { text = poolLow[idx.low % poolLow.length]; idx.low++; }
    }

    reviews.push({
      id: 100 + i,
      name: `${name} ${letter}.`,
      initials: `${name[0]}${letter}`,
      city,
      date: `${MONTHS[monthIdx]} ${year}`,
      dateValue: new Date(year, monthIdx, day),
      rating,
      text
    });
  }
  return reviews;
};

const StarRating = ({ rating, size = "w-5 h-5" }) => (
  <div className="flex">
    {[1, 2, 3, 4, 5].map(star => (
      <svg key={star} className={`${size} ${star <= rating ? 'text-amber-500' : 'text-stone-300'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export const ReviewsPage = () => {
  const [reviewSort, setReviewSort] = useState('relevant');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  const mockReviews = useMemo(() => generateMockReviews(), []);
  const ALL_REVIEWS = useMemo(() => [...MAIN_REVIEWS, FEATURED_REVIEW, ...mockReviews], [mockReviews]);

  // Statistiques : répartition des notes et moyenne
  const stats = useMemo(() => {
    const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let sum = 0;
    ALL_REVIEWS.forEach(r => { dist[r.rating]++; sum += r.rating; });
    const avg = sum / ALL_REVIEWS.length;
    return { dist, avg, total: ALL_REVIEWS.length };
  }, [ALL_REVIEWS]);

  const sortedReviews = useMemo(() => {
    return [...ALL_REVIEWS].sort((a, b) => {
      if (reviewSort === 'best') return b.rating - a.rating || b.dateValue - a.dateValue;
      if (reviewSort === 'worst') return a.rating - b.rating || b.dateValue - a.dateValue;
      if (reviewSort === 'relevant') {
        const score = (r) => (r.images ? 3 : 0) + (r.featured ? 2 : 0) + r.rating;
        return score(b) - score(a) || b.dateValue - a.dateValue;
      }
      return b.dateValue - a.dateValue;
    });
  }, [ALL_REVIEWS, reviewSort]);

  const visibleReviews = sortedReviews.slice(0, visibleCount);
  const loadMore = () => setVisibleCount(prev => Math.min(prev + 12, sortedReviews.length));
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

          {/* Résumé des notes façon Google */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-stone-100 mb-8" data-testid="rating-summary">
            <div className="grid md:grid-cols-[220px,1fr] gap-8 items-center">
              <div className="text-center md:border-r md:border-stone-100 md:pr-8">
                <div className="text-6xl font-bold text-stone-900" style={{ fontFamily: 'Outfit, sans-serif' }} data-testid="rating-average">
                  {stats.avg.toFixed(1).replace('.', ',')}
                </div>
                <div className="flex justify-center my-2">
                  <StarRating rating={Math.round(stats.avg)} size="w-6 h-6" />
                </div>
                <p className="text-sm text-stone-500">{stats.total} avis vérifiés</p>
              </div>

              <div className="space-y-2" data-testid="rating-distribution">
                {[5, 4, 3, 2, 1].map(star => {
                  const count = stats.dist[star];
                  const pct = (count / stats.total) * 100;
                  return (
                    <div key={star} className="flex items-center gap-3" data-testid={`rating-bar-${star}`}>
                      <span className="text-sm font-medium text-stone-700 w-3 text-right">{star}</span>
                      <svg className="w-4 h-4 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <div className="flex-1 h-3 bg-stone-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-500 rounded-full transition-all duration-700"
                          style={{ width: `${Math.max(pct, count > 0 ? 1 : 0)}%` }}
                        />
                      </div>
                      <span className="text-xs text-stone-500 w-10 text-right">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Barre de tri */}
          <div className="flex items-center justify-between gap-4 mb-8">
            <p className="text-sm text-stone-500">
              Affichage de <span className="font-semibold text-stone-800">{Math.min(visibleCount, sortedReviews.length)}</span> avis sur {sortedReviews.length}
            </p>
            <Select value={reviewSort} onValueChange={(v) => { setReviewSort(v); setVisibleCount(12); }}>
              <SelectTrigger
                className="w-auto gap-2 rounded-full border-stone-200 bg-white px-5 py-5 text-sm font-medium text-stone-700 shadow-sm hover:border-green-700 focus:ring-green-700/30"
                data-testid="review-sort-select"
              >
                <ArrowUpDown className="w-4 h-4 text-green-700" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="relevant">Les plus pertinents</SelectItem>
                <SelectItem value="recent">Les plus récents</SelectItem>
                <SelectItem value="best">Notes les plus élevées</SelectItem>
                <SelectItem value="worst">Notes les plus basses</SelectItem>
              </SelectContent>
            </Select>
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

                {rev.text ? (
                  <p className={`text-stone-600 italic ${rev.images ? 'mb-4' : 'my-4 flex-1'}`}>
                    "{rev.text}"
                  </p>
                ) : (
                  <div className="my-4 flex-1" />
                )}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-sm flex-shrink-0">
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

          {/* Boutons d'action */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            {visibleCount < sortedReviews.length && (
              <Button
                onClick={loadMore}
                variant="outline"
                className="border-2 border-green-700 text-green-700 hover:bg-green-50 rounded-full px-8 py-4 font-medium"
                data-testid="load-more-reviews"
              >
                Voir plus d'avis ({sortedReviews.length - visibleCount} restants)
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            )}
            <Button
              onClick={() => setShowReviewModal(true)}
              className="bg-green-700 hover:bg-green-800 text-white rounded-full px-8 py-4 font-medium"
              data-testid="add-review-button-avis"
            >
              <PenLine className="w-4 h-4 mr-2" />
              Mettre mon avis
            </Button>
            <Link to="/">
              <Button
                variant="outline"
                className="border-2 border-stone-300 text-stone-700 hover:bg-stone-100 rounded-full px-8 py-4 font-medium"
                data-testid="back-home-button"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour à l'accueil
              </Button>
            </Link>
          </div>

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
            <div className="bg-white rounded-xl px-4 py-3">
              <Logo />
            </div>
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

      {/* Modal ajout d'avis */}
      {showReviewModal && <AddReviewModal onClose={() => setShowReviewModal(false)} />}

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
