import React, { useState, useEffect } from 'react';
import '@/App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Logo } from './components/Logo';
import { EligibilityForm } from './components/EligibilityForm';
import { AddReviewModal } from './components/AddReviewModal';
import { LogoDownload } from './components/LogoDownload';
import { DevisModal } from './components/DevisModal';
import { 
  Home as HomeIcon, 
  Check, 
  Shield, 
  Award, 
  TrendingDown, 
  Euro, 
  Phone,
  Mail,
  ChevronDown,
  Sparkles,
  ThermometerSnowflake,
  Leaf,
  MessageCircle,
  MapPin,
  Menu,
  X
} from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './components/ui/accordion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const savingsData = [
  { name: 'Avant', Électricité: 1200, Gaz: 1000 },
  { name: 'Après', Électricité: 1135, Gaz: 911 }
];

// WhatsApp Business — remplacez par votre vrai numéro (format international sans + ni espaces)
const WHATSAPP_NUMBER = "33612345678";
const WHATSAPP_MSG = "Bonjour, je souhaite des informations sur l'isolation de mes combles et les aides disponibles.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`;

// Reviews data
const REVIEWS = [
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
  },
  { id: 4, name: "BENALI K.", initials: "BK", city: "Marseille", date: "Février 2025", dateValue: new Date("2025-02-05"), rating: 5, text: "Nickel, équipe très pro et à l'écoute. Rien à redire." },
  { id: 5, name: "DUPONT M.", initials: "DM", city: "Bordeaux", date: "Janvier 2025", dateValue: new Date("2025-01-08"), rating: 4, text: "Bonne prestation dans l'ensemble. Petit retard sur le rendez-vous mais rattrapé rapidement." },
  { id: 6, name: "EL AMRANI Y.", initials: "EY", city: "Lille", date: "Décembre 2024", dateValue: new Date("2024-12-18"), rating: 5, text: "Franchement au top ! Aide de l'État bien expliquée, aucun reste à charge. Merci." },
  { id: 7, name: "MARTINEZ S.", initials: "MS", city: "Montpellier", date: "Novembre 2024", dateValue: new Date("2024-11-14"), rating: 5, text: "Très satisfait, dossier MaPrimeRénov' géré de A à Z, on n'a rien eu à faire." },
  { id: 8, name: "OUATTARA F.", initials: "OF", city: "Rennes", date: "Octobre 2024", dateValue: new Date("2024-10-30"), rating: 4, text: "Travaux propres et rapides. Petit délai pour l'attestation mais rien de grave." },
  { id: 9, name: "PETIT L.", initials: "PL", city: "Strasbourg", date: "Octobre 2024", dateValue: new Date("2024-10-12"), rating: 3, text: "Prestation correcte, la communication aurait pu être meilleure sur les délais." },
  { id: 10, name: "TAIEB N.", initials: "TN", city: "Nice", date: "Septembre 2024", dateValue: new Date("2024-09-25"), rating: 5, text: "Rien à dire, tout est nickel. Facture d'énergie déjà en baisse." },
  { id: 11, name: "ROUX C.", initials: "RC", city: "Grenoble", date: "Septembre 2024", dateValue: new Date("2024-09-08"), rating: 5, text: "Très professionnel, équipe sympathique. Je recommande." },
  { id: 12, name: "AZOULAY D.", initials: "AD", city: "Paris", date: "Août 2024", dateValue: new Date("2024-08-20"), rating: 4, text: "Bonne entreprise, isolation efficace. On sent déjà la différence." },
];

const StarRating = ({ rating }) => (
  <div className="flex">
    {[1,2,3,4,5].map(star => (
      <svg key={star} className={`w-5 h-5 ${star <= rating ? 'text-amber-500' : 'text-stone-300'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const Home = () => {
  const [showForm, setShowForm] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showDevisModal, setShowDevisModal] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reviewSort, setReviewSort] = useState('recent'); // recent | best | worst | relevant
  const [reviewsExpanded, setReviewsExpanded] = useState(false);
  const [showWhatsAppIntro, setShowWhatsAppIntro] = useState(false);

  // WhatsApp intro popup: apparaît après 1,5s, disparaît après 7s
  useEffect(() => {
    const showTimer = setTimeout(() => setShowWhatsAppIntro(true), 1500);
    const hideTimer = setTimeout(() => setShowWhatsAppIntro(false), 8500);
    return () => { clearTimeout(showTimer); clearTimeout(hideTimer); };
  }, []);

  // Fermer le menu mobile après clic sur un lien
  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Tri et filtrage des avis
  const sortedReviews = [...REVIEWS].sort((a, b) => {
    if (reviewSort === 'best') return b.rating - a.rating;
    if (reviewSort === 'worst') return a.rating - b.rating;
    if (reviewSort === 'relevant') {
      // Pertinence: avis avec photos + notes hautes
      const aScore = (a.images ? 2 : 0) + a.rating;
      const bScore = (b.images ? 2 : 0) + b.rating;
      return bScore - aScore;
    }
    return b.dateValue - a.dateValue; // recent
  });

  const visibleReviews = reviewsExpanded ? sortedReviews : sortedReviews.slice(0, 3);

  return (
    <div className="min-h-screen bg-stone-50" style={{ fontFamily: 'DM Sans, sans-serif' }}>
      {/* Header - Non sticky */}
      <header 
        className="bg-white shadow-sm z-40"
        data-testid="header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Logo />
            <nav className="hidden md:flex items-center gap-6">
              <a href="#avantages" className="text-stone-600 hover:text-green-700 transition-colors">Avantages</a>
              <a href="#economies" className="text-stone-600 hover:text-green-700 transition-colors">Économies</a>
              <a href="#processus" className="text-stone-600 hover:text-green-700 transition-colors">Processus</a>
              <a href="#faq" className="text-stone-600 hover:text-green-700 transition-colors">FAQ</a>
              <a href="#" onClick={(e) => { e.preventDefault(); document.querySelector('[data-testid="testimonials-section"]')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-stone-600 hover:text-green-700 transition-colors">Avis</a>
              <Button 
                onClick={() => setShowDevisModal(true)}
                variant="outline"
                className="border-2 border-green-700 text-green-700 hover:bg-green-50 rounded-full px-5 py-2"
                data-testid="header-devis-button"
              >
                Demander mon devis
              </Button>
              <Button 
                onClick={() => setShowForm(true)}
                className="bg-green-700 hover:bg-green-800 text-white rounded-full px-5 py-2"
                data-testid="header-cta-button"
              >
                Tester mon éligibilité
              </Button>
            </nav>
            
            {/* Mobile: hamburger toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100 transition-colors"
              aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile menu drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-stone-200 pt-4 animate-in fade-in slide-in-from-top-2" data-testid="mobile-menu">
              <nav className="flex flex-col gap-1">
                <a href="#avantages" onClick={closeMobileMenu} className="text-stone-700 hover:text-green-700 hover:bg-stone-50 px-3 py-3 rounded-lg transition-colors font-medium">Avantages</a>
                <a href="#economies" onClick={closeMobileMenu} className="text-stone-700 hover:text-green-700 hover:bg-stone-50 px-3 py-3 rounded-lg transition-colors font-medium">Économies</a>
                <a href="#financement" onClick={closeMobileMenu} className="text-stone-700 hover:text-green-700 hover:bg-stone-50 px-3 py-3 rounded-lg transition-colors font-medium">Aides financières</a>
                <a href="#processus" onClick={closeMobileMenu} className="text-stone-700 hover:text-green-700 hover:bg-stone-50 px-3 py-3 rounded-lg transition-colors font-medium">Processus</a>
                <a href="#" onClick={(e) => { e.preventDefault(); closeMobileMenu(); document.querySelector('[data-testid="testimonials-section"]')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-stone-700 hover:text-green-700 hover:bg-stone-50 px-3 py-3 rounded-lg transition-colors font-medium">Avis</a>
                <a href="#faq" onClick={closeMobileMenu} className="text-stone-700 hover:text-green-700 hover:bg-stone-50 px-3 py-3 rounded-lg transition-colors font-medium">FAQ</a>

                <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-stone-200">
                  <Button
                    onClick={() => { closeMobileMenu(); setShowDevisModal(true); }}
                    variant="outline"
                    className="border-2 border-green-700 text-green-700 hover:bg-green-50 rounded-full py-2 text-sm"
                    data-testid="mobile-menu-devis"
                  >
                    Devis
                  </Button>
                  <Button
                    onClick={() => { closeMobileMenu(); setShowForm(true); }}
                    className="bg-green-700 hover:bg-green-800 text-white rounded-full py-2 text-sm"
                    data-testid="mobile-menu-eligibility"
                  >
                    Éligibilité
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section 
        className="pt-12 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-stone-50 via-stone-100 to-stone-200 relative overflow-hidden"
        data-testid="hero-section"
      >
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                <Sparkles className="w-4 h-4 inline mr-2" />
                Offre limitée 2028
              </div>
              
              <h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
                style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}
                data-testid="hero-title"
              >
                <span className="block">Votre Isolation</span>
                <span className="block mt-2">
                  <span className="bg-green-700 text-white px-3 py-1 rounded-lg">prise en charge</span>
                </span>
                <span className="block mt-2">
                  <span className="bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">jusqu'à</span>
                  {' '}
                  <span className="relative inline-block">
                    <span className="text-amber-500 font-black">100%</span>
                    <svg className="absolute -bottom-1 left-0 w-full" height="8" viewBox="0 0 100 8" preserveAspectRatio="none">
                      <path d="M0,4 Q25,0 50,4 T100,4" fill="none" stroke="#F59E0B" strokeWidth="3"/>
                    </svg>
                  </span>
                </span>
              </h1>

              <p className="text-xl text-stone-600 leading-relaxed" data-testid="hero-description">
                Réduisez vos factures d'énergie jusqu'à <strong>16%</strong> avec notre solution d'isolation thermique professionnelle. Économisez jusqu'à <strong>114€ par an</strong> tout en protégeant la planète.
              </p>

              {/* Note client globale */}
              <div className="flex items-center gap-3" data-testid="hero-rating">
                <div className="flex">
                  {[1,2,3,4,5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-stone-700 font-semibold">
                  <span className="text-stone-900">4,8/5</span>
                  <span className="text-stone-500 font-normal"> — 927 avis vérifiés</span>
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => setShowForm(true)}
                  className="bg-green-700 hover:bg-green-800 text-white rounded-full px-8 py-6 text-lg font-medium shadow-lg hover:shadow-xl transition-all"
                  data-testid="hero-cta-button"
                >
                  Vérifier mon éligibilité
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => document.getElementById('economies').scrollIntoView({ behavior: 'smooth' })}
                  className="border-2 border-stone-200 hover:border-green-700 rounded-full px-8 py-6 text-lg"
                  data-testid="hero-secondary-button"
                >
                  Voir les économies
                </Button>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-4" data-testid="hero-trust-badges">
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <div className="bg-green-700 text-white p-2 rounded-lg">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="font-medium">ACERMI Certifié</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <div className="bg-green-700 text-white p-2 rounded-lg">
                    <Shield className="w-4 h-4" />
                  </div>
                  <span className="font-medium">RGE Certifié</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <div className="bg-green-700 text-white p-2 rounded-lg">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="font-medium">Garantie Décennale</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <div className="bg-green-700 text-white p-2 rounded-lg">
                    <Leaf className="w-4 h-4" />
                  </div>
                  <span className="font-medium">Éco-responsable</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1655300283246-1ef0317a565d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlY28lMjBmcmllbmRseSUyMGhvbWUlMjBzb2xhciUyMHBhbmVscyUyMGluc3VsYXRpb24lMjByZW5vdmF0aW9ufGVufDB8fHx8MTc2ODc2NDg1Nnww&ixlib=rb-4.1.0&q=85"
                alt="Maison écologique moderne"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
                data-testid="hero-image"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-xl">
                    <TrendingDown className="w-8 h-8 text-green-700" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-700">-114€</p>
                    <p className="text-sm text-stone-600">Économie moyenne/an</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-stone-400" />
        </div>
      </section>

      {/* Avantages Section - Bento Grid */}
      <section id="avantages" className="py-24 px-4 sm:px-6 lg:px-8" data-testid="avantages-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 
              className="text-4xl sm:text-5xl font-bold mb-4"
              style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917', textWrap: 'balance' }}
            >
              Pourquoi choisir notre isolation ?
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Des avantages concrets pour votre confort et votre portefeuille
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1 - Réactivité Totale */}
            <div className="bg-white border border-stone-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-blue-100 p-4 rounded-2xl w-fit mb-4">
                <Sparkles className="w-8 h-8 text-blue-700" />
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                Réactivité Totale
              </h3>
              <p className="text-stone-600 leading-relaxed">
                Une équipe dédiée pour une réponse éclair à votre demande. Nous vous recontactons en <strong>moins de 24h</strong>.
              </p>
            </div>

            {/* Card 2 - Intervention Nationale */}
            <div className="bg-white border border-stone-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-green-100 p-4 rounded-2xl w-fit mb-4">
                <MapPin className="w-8 h-8 text-green-700" />
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                Intervention Nationale
              </h3>
              <p className="text-stone-600 leading-relaxed">
                Nous nous déplaçons partout en France métropolitaine. Où que vous soyez, nous sommes là.
              </p>
            </div>

            {/* Card 3 - Installation Express */}
            <div className="bg-white border border-stone-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-amber-100 p-4 rounded-2xl w-fit mb-4">
                <Award className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                Installation Express
              </h3>
              <p className="text-stone-600 leading-relaxed">
                Chantier terminé et propre en 1 journée seulement. Nous minimisons les nuisances pour votre quotidien.
              </p>
            </div>

            {/* Card 4 - Valorisation Immobilière - Large with family image */}
            <div className="md:col-span-3 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 relative" data-testid="valorisation-card">
              {/* Background image */}
              <img 
                src="https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?crop=entropy&cs=srgb&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=85&w=1200"
                alt="Famille heureuse dans leur maison"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 via-green-800/70 to-green-700/50"></div>

              <div className="relative z-10 p-8 lg:p-10">
                <div className="flex items-start gap-6 mb-8">
                  <div className="bg-white/20 p-4 rounded-2xl shrink-0">
                    <HomeIcon className="w-10 h-10 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                      Valorisation Immobilière — Cap 2030
                    </h3>
                    <p className="text-white/90 leading-relaxed">
                      La <strong className="text-white">Loi Climat et Résilience (n°2021-1104)</strong> rend la location des passoires thermiques (DPE&nbsp;F et G) progressivement interdite. Anticiper, c'est préserver la valeur de votre bien — et la sécurité d'une mise en location future.
                    </p>
                  </div>
                </div>

                {/* Timeline interdictions location */}
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                  <p className="text-white font-semibold mb-5 flex items-center gap-2">
                    <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">⚠ Calendrier officiel</span>
                    Votre logement classé F ou G&nbsp;? Il devient interdit à la location.
                  </p>
                  <div className="grid md:grid-cols-3 gap-4" data-testid="loi-climat-timeline">
                    <div className="bg-white/95 rounded-xl p-5 border-l-4 border-red-600">
                      <div className="text-3xl font-black text-stone-900" style={{ fontFamily: 'Outfit, sans-serif' }}>2025</div>
                      <div className="text-sm font-semibold text-stone-800 mt-1">Interdiction de louer les G</div>
                      <div className="text-xs text-red-700 font-medium mt-2">Déjà en vigueur</div>
                    </div>
                    <div className="bg-white/95 rounded-xl p-5 border-l-4 border-amber-500">
                      <div className="text-3xl font-black text-stone-900" style={{ fontFamily: 'Outfit, sans-serif' }}>2028</div>
                      <div className="text-sm font-semibold text-stone-800 mt-1">Interdiction des logements classés F</div>
                      <div className="text-xs text-amber-700 font-medium mt-2">Plus que 3 ans</div>
                    </div>
                    <div className="bg-white/95 rounded-xl p-5 border-l-4 border-stone-500">
                      <div className="text-3xl font-black text-stone-900" style={{ fontFamily: 'Outfit, sans-serif' }}>2034</div>
                      <div className="text-sm font-semibold text-stone-800 mt-1">Interdiction des logements classés E</div>
                      <div className="text-xs text-stone-600 font-medium mt-2">Anticipez maintenant</div>
                    </div>
                  </div>
                  <p className="text-white/80 text-xs mt-4 italic">
                    Sources&nbsp;: Loi Climat et Résilience du 22 août 2021 — Articles 159 à 165. Calendrier confirmé par le Décret n°2021-19 (DPE) et l'État via ecologie.gouv.fr.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 5 - Réduisez vos factures */}
            <div className="bg-white border border-stone-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-amber-100 p-4 rounded-2xl w-fit mb-4">
                <TrendingDown className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                Réduisez vos factures
              </h3>
              <p className="text-stone-600 leading-relaxed">
                Économisez jusqu'à <strong>16,6%</strong> sur vos factures de chauffage. C'est <strong>114€ par an</strong> qui restent dans votre poche.
              </p>
            </div>

            {/* Card 6 - Confort thermique */}
            <div className="bg-white border border-stone-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-blue-100 p-4 rounded-2xl w-fit mb-4">
                <ThermometerSnowflake className="w-8 h-8 text-blue-700" />
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                Confort thermique
              </h3>
              <p className="text-stone-600 leading-relaxed">
                Fini les courants d'air et les variations de température. Profitez d'une chaleur homogène en hiver.
              </p>
            </div>

            {/* Card 7 - Protégez la planète */}
            <div className="bg-white border border-stone-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-green-100 p-4 rounded-2xl w-fit mb-4">
                <Leaf className="w-8 h-8 text-green-700" />
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                Éco-responsable
              </h3>
              <p className="text-stone-600 leading-relaxed">
                Réduisez votre empreinte carbone et participez à la transition énergétique pour un avenir durable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Économies Section avec graphique */}
      <section id="economies" className="py-24 px-4 sm:px-6 lg:px-8 bg-white" data-testid="economies-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 
              className="text-4xl sm:text-5xl font-bold mb-4"
              style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917', textWrap: 'balance' }}
            >
              Preuves réelles des économies
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Des données vérifiées par l'INSEE et l'Observatoire national de la rénovation énergétique
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Graphique */}
            <div className="bg-stone-50 border border-stone-100 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                Facture annuelle moyenne (€)
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={savingsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                  <XAxis dataKey="name" stroke="#78716C" />
                  <YAxis stroke="#78716C" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #E7E5E4', 
                      borderRadius: '12px',
                      fontFamily: 'DM Sans, sans-serif'
                    }} 
                  />
                  <Legend />
                  <Bar dataKey="Électricité" fill="#166534" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="Gaz" fill="#F59E0B" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Statistiques */}
            <div className="space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-green-700 text-white p-3 rounded-xl">
                    <TrendingDown className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-green-700">-5,4%</p>
                    <p className="text-stone-600">Réduction pour chauffage électrique</p>
                    <p className="text-sm text-stone-500 mt-2">Soit 114€ d'économie par an en moyenne</p>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-amber-600 text-white p-3 rounded-xl">
                    <TrendingDown className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-amber-600">-8,9%</p>
                    <p className="text-stone-600">Réduction pour chauffage au gaz</p>
                    <p className="text-sm text-stone-500 mt-2">Soit 91€ d'économie par an en moyenne</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-700 text-white p-3 rounded-xl">
                    <TrendingDown className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-blue-700">-16,6%</p>
                    <p className="text-stone-600">Pour les passoires énergétiques (DPE F/G)</p>
                    <p className="text-sm text-stone-500 mt-2">Jusqu'à 200€ d'économie par an</p>
                  </div>
                </div>
              </div>

              <div className="bg-stone-100 rounded-2xl p-4">
                <p className="text-xs text-stone-500 italic">
                  Source : INSEE & Observatoire national de la rénovation énergétique (2025)
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={() => setShowForm(true)}
              className="bg-green-700 hover:bg-green-800 text-white rounded-full px-8 py-6 text-lg font-medium shadow-lg"
              data-testid="economies-cta-button"
            >
              Calculer mes économies
            </Button>
          </div>
        </div>
      </section>

      {/* Travaux 100% financés Section */}
      <section id="financement" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-900 via-green-800 to-green-700 text-white" data-testid="financement-section">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block bg-amber-500 text-stone-900 px-4 py-2 rounded-full text-sm font-bold mb-6">
            Aides cumulables de l'État
          </div>
          <h2
            className="text-4xl sm:text-5xl font-bold mb-6 leading-tight"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Travaux <span className="text-amber-400">100% financés</span>,<br/>aucun reste à charge.
          </h2>
          <p className="text-lg text-white/90 leading-relaxed mb-10 max-w-3xl mx-auto">
            Votre isolation de combles est <strong className="text-white">entièrement prise en charge</strong> par le cumul de <strong className="text-amber-300">MaPrimeRénov'</strong> (Anah) et des <strong className="text-amber-300">Certificats d'Économies d'Énergie (CEE)</strong>, dispositifs officiels de l'État.
          </p>

          <ul className="space-y-3 mb-10 text-left max-w-2xl mx-auto">
            <li className="flex items-start gap-3">
              <div className="bg-amber-400 text-stone-900 rounded-full p-1 mt-0.5 shrink-0">
                <Check className="w-4 h-4" strokeWidth={3} />
              </div>
              <span className="text-white/95"><strong>MaPrimeRénov'</strong> — Aide directe de l'État (Anah), versée selon vos revenus.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-amber-400 text-stone-900 rounded-full p-1 mt-0.5 shrink-0">
                <Check className="w-4 h-4" strokeWidth={3} />
              </div>
              <span className="text-white/95"><strong>CEE (Coup de pouce Isolation)</strong> — Financée par les fournisseurs d'énergie, obligatoire depuis la loi POPE 2005.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-amber-400 text-stone-900 rounded-full p-1 mt-0.5 shrink-0">
                <Check className="w-4 h-4" strokeWidth={3} />
              </div>
              <span className="text-white/95"><strong>Nous nous occupons du dossier</strong> — Constitution administrative, demandes d'aides, suivi : on prend tout en charge à votre place.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="bg-amber-400 text-stone-900 rounded-full p-1 mt-0.5 shrink-0">
                <Check className="w-4 h-4" strokeWidth={3} />
              </div>
              <span className="text-white/95"><strong>Économies d'énergie immédiates</strong> dès le premier hiver.</span>
            </li>
          </ul>

          <div className="flex flex-wrap justify-center gap-4 text-xs text-white/70 mb-8">
            <a href="https://www.maprimerenov.gouv.fr" target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-300 transition-colors" data-testid="link-maprimerenov">
              → maprimerenov.gouv.fr (source officielle)
            </a>
            <a href="https://www.ecologie.gouv.fr/dispositif-des-certificats-deconomies-denergie" target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-300 transition-colors" data-testid="link-cee">
              → CEE — ecologie.gouv.fr
            </a>
            <a href="https://france-renov.gouv.fr" target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-300 transition-colors" data-testid="link-france-renov">
              → France Rénov'
            </a>
          </div>

          <Button
            onClick={() => setShowForm(true)}
            className="bg-amber-400 hover:bg-amber-500 text-stone-900 rounded-full px-10 py-6 text-lg font-bold shadow-xl"
            data-testid="financement-cta-button"
          >
            Vérifier mes aides en 2 min
          </Button>
        </div>
      </section>

      {/* Processus Section */}
      <section id="processus" className="py-24 px-4 sm:px-6 lg:px-8 bg-stone-50" data-testid="processus-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 
              className="text-4xl sm:text-5xl font-bold mb-4"
              style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917', textWrap: 'balance' }}
            >
              Comment ça marche ?
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Un processus simple et transparent en 4 étapes
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Vérification',
                description: 'Testez votre éligibilité en 2 minutes avec notre formulaire en ligne',
                icon: Check
              },
              {
                step: '02',
                title: 'Visite technique',
                description: 'Un expert RGE visite votre logement gratuitement pour un diagnostic précis',
                icon: HomeIcon
              },
              {
                step: '03',
                title: 'Devis personnalisé',
                description: 'Recevez votre devis détaillé et choisissez vos matériaux isolants',
                icon: Shield
              },
              {
                step: '04',
                title: 'Installation',
                description: 'Nos artisans certifiés réalisent vos travaux dans les meilleurs délais',
                icon: Award
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="relative">
                  {index < 3 && (
                    <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-stone-200" style={{ zIndex: 0 }}></div>
                  )}
                  <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 relative z-10">
                    <div className="bg-green-100 text-green-700 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                      {item.step}
                    </div>
                    <Icon className="w-8 h-8 text-green-700 mb-4" />
                    <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                      {item.title}
                    </h3>
                    <p className="text-stone-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 bg-white border border-stone-100 rounded-2xl p-8 shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <img 
                src="https://images.pexels.com/photos/6124239/pexels-photo-6124239.jpeg"
                alt="Installation isolation combles"
                className="w-full md:w-1/2 rounded-xl object-cover h-64"
              />
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                  Techniques d'Isolation Haute Performance
                </h3>
                <p className="text-stone-600 leading-relaxed mb-6">
                  Nous utilisons exclusivement des laines minérales premium, certifiées ACERMI, garantissant une résistance thermique optimale et des performances durables.
                </p>
                <div className="space-y-4">
                  <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                    <h4 className="font-semibold text-green-900 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                      Isolation par Déroulé
                    </h4>
                    <p className="text-sm text-stone-600 mb-2">
                      Technique adaptée aux combles perdus accessibles.
                    </p>
                    <p className="text-xs text-green-700 font-medium">
                      Marque URSA SOUFL'R ROLL 280 • N° ACERMI 03/058/087
                    </p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                    <h4 className="font-semibold text-green-900 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                      Isolation par Soufflage
                    </h4>
                    <p className="text-sm text-stone-600 mb-2">
                      Méthode professionnelle pour combles difficiles d'accès. Couverture homogène et sans pont thermique.
                    </p>
                    <p className="text-xs text-green-700 font-medium">
                      Marque URSA SOUFL'R 47 • N° ACERMI 14/D/58/950
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-stone-600 pt-2">
                    <Check className="w-5 h-5 text-green-700" />
                    <span className="text-sm font-medium">Installation réalisée par nos artisans agréés RGE. Travaux couverts par la Garantie Décennale.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Témoignages et Certificats - DÉPLACÉE AVANT FAQ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-stone-50 to-white" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 
              className="text-4xl sm:text-5xl font-bold mb-4"
              style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917', textWrap: 'balance' }}
            >
              Nos clients nous font confiance
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Plus de 2 500 familles satisfaites depuis 2012
            </p>
          </div>

          {/* Tri des avis */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8" data-testid="reviews-toolbar">
            <div className="flex items-center gap-3">
              <div className="text-sm text-stone-600">
                <span className="font-bold text-stone-900">927 avis</span> · Note globale <span className="font-bold text-stone-900">4,8/5</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="review-sort" className="text-sm text-stone-500">Trier&nbsp;:</label>
              <select
                id="review-sort"
                value={reviewSort}
                onChange={(e) => { setReviewSort(e.target.value); setReviewsExpanded(false); }}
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

          <div className="grid md:grid-cols-3 gap-8 mb-8" data-testid="reviews-grid">
            {visibleReviews.map((rev) => (
              <div key={rev.id} className="bg-white border border-stone-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all flex flex-col" data-testid={`review-card-${rev.id}`}>
                <StarRating rating={rev.rating} />

                {rev.images && (
                  <div className="grid grid-cols-2 gap-2 mt-4 mb-4">
                    {rev.images.map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt={`Photo travaux ${idx + 1}`}
                        className="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                        loading="lazy"
                        onClick={() => setLightboxImage(img)}
                      />
                    ))}
                  </div>
                )}

                <p className={`text-stone-600 italic ${rev.images ? 'mb-4' : 'my-4 flex-1'}`}>
                  "{rev.text}"
                </p>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">
                    {rev.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{rev.name}</p>
                    <p className="text-xs text-stone-500">{rev.city} - {rev.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-stone-100 mt-auto">
                  <Check className="w-4 h-4 text-green-700" />
                  <span className="text-xs text-green-700 font-medium">Avis vérifié par l'administration</span>
                </div>
              </div>
            ))}
          </div>

          {/* Voir plus / moins */}
          {sortedReviews.length > 3 && (
            <div className="text-center mb-12">
              <button
                type="button"
                onClick={() => setReviewsExpanded(!reviewsExpanded)}
                className="inline-flex items-center gap-2 border-2 border-green-700 text-green-700 hover:bg-green-50 rounded-full px-6 py-3 font-medium transition-colors"
                data-testid="reviews-toggle"
              >
                {reviewsExpanded ? (
                  <>Voir moins <ChevronDown className="w-4 h-4 rotate-180 transition-transform" /></>
                ) : (
                  <>Voir plus d'avis ({sortedReviews.length - 3}) <ChevronDown className="w-4 h-4 transition-transform" /></>
                )}
              </button>
            </div>
          )}

          {/* Bouton pour ajouter un avis */}
          <div className="text-center mb-16">
            <Button
              onClick={() => setShowReviewModal(true)}
              className="bg-green-700 hover:bg-green-800 text-white rounded-full px-8 py-4"
              data-testid="add-review-button"
            >
              Ajouter mon avis
            </Button>
          </div>

          {/* Certificats et garanties */}
          <div className="bg-white border border-stone-100 rounded-2xl p-8 shadow-xl" data-testid="certifications-block">
            <h3 className="text-2xl font-bold text-center mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
              Nos Certifications et Garanties
            </h3>
            <p className="text-center text-stone-500 text-sm mb-8">Des labels officiels qui garantissent la qualité et votre éligibilité aux aides de l'État.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
              <div className="text-center">
                <div className="bg-stone-50 rounded-2xl p-4 flex items-center justify-center h-32">
                  <img src="/logos/rge_badge.png" alt="RGE Reconnu Garant de l'Environnement" className="max-h-24 w-auto object-contain" />
                </div>
                <h4 className="font-semibold mt-3 text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>RGE</h4>
                <p className="text-xs text-stone-500">Reconnu Garant de l'Environnement</p>
              </div>

              <div className="text-center">
                <div className="bg-stone-50 rounded-2xl p-4 flex items-center justify-center h-32">
                  <img src="/logos/qualibat_badge.png" alt="Qualibat RGE" className="max-h-24 w-auto object-contain" />
                </div>
                <h4 className="font-semibold mt-3 text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>Qualibat RGE</h4>
                <p className="text-xs text-stone-500">Qualification professionnelle</p>
              </div>

              <div className="text-center">
                <div className="bg-stone-50 rounded-2xl p-4 flex items-center justify-center h-32">
                  <img src="/logos/maprimerenov_badge.png" alt="MaPrimeRénov'" className="max-h-24 w-auto object-contain" />
                </div>
                <h4 className="font-semibold mt-3 text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>MaPrimeRénov'</h4>
                <p className="text-xs text-stone-500">Partenaire agréé Anah</p>
              </div>

              <div className="text-center">
                <div className="bg-stone-50 rounded-2xl p-4 flex items-center justify-center h-32">
                  <img src="/logos/acermi_badge.png" alt="ACERMI" className="max-h-24 w-auto object-contain" />
                </div>
                <h4 className="font-semibold mt-3 text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>ACERMI</h4>
                <p className="text-xs text-stone-500">Matériaux certifiés</p>
              </div>
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-sm text-stone-500 italic">
                Toutes nos installations sont couvertes par une assurance responsabilité civile professionnelle et une garantie décennale. 
                Nos artisans sont certifiés RGE et formés régulièrement aux dernières normes en vigueur.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 bg-white" data-testid="faq-section">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 
              className="text-4xl sm:text-5xl font-bold mb-4"
              style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917', textWrap: 'balance' }}
            >
              Questions fréquentes
            </h2>
            <p className="text-xl text-stone-600">
              Tout ce que vous devez savoir sur les aides à l'isolation
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-stone-50 rounded-2xl border border-stone-100 px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Comment bénéficier de la prise en charge jusqu'à 100% ?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-stone-600 leading-relaxed">
                Le montant de la prise en charge dépend de vos revenus (barèmes de l'État), de votre zone géographique et de votre type de chauffage. Notre simulateur d'éligibilité calcule automatiquement vos primes CEE (Certificats d'Économie d'Énergie) et MaPrimeRénov' pour réduire votre reste à charge au minimum, voire à zéro selon votre situation.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-stone-50 rounded-2xl border border-stone-100 px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Quels types d'isolation proposez-vous ?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-stone-600 leading-relaxed">
                Nous sommes spécialisés dans l'isolation des combles perdus avec deux techniques professionnelles : le déroulé et le soufflage. Nous utilisons exclusivement des laines minérales premium certifiées ACERMI, garantissant une résistance thermique optimale et des économies d'énergie durables.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-stone-50 rounded-2xl border border-stone-100 px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Combien de temps durent les travaux ?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-stone-600 leading-relaxed">
                L'isolation des combles perdus se réalise en une seule journée. Nos équipes certifiées RGE travaillent rapidement et proprement, avec un minimum de nuisances pour votre quotidien. Vous pouvez réintégrer votre logement le soir même. Le chantier est laissé parfaitement propre.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-stone-50 rounded-2xl border border-stone-100 px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Quelles sont les conditions pour bénéficier des aides maximales ?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-stone-600 leading-relaxed">
                Pour bénéficier des aides maximales, vous devez être propriétaire ou locataire d'une maison individuelle de plus de 2 ans. Le montant des aides varie selon vos revenus et votre zone géographique. Nous nous occupons de toutes les démarches administratives pour les aides CEE et MaPrimeRénov'.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-stone-50 rounded-2xl border border-stone-100 px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Qu'est-ce que MaPrimeRénov' et suis-je éligible ?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-stone-600 leading-relaxed">
                MaPrimeRénov' est l'aide de l'État versée par l'<strong>Anah</strong> (Agence nationale de l'habitat) pour financer les travaux de rénovation énergétique. Elle est ouverte à tous les propriétaires occupants ou bailleurs d'un logement de plus de 15 ans (2 ans en cas de rénovation par gestes). Le montant dépend de vos revenus fiscaux — 4 tranches (Bleu, Jaune, Violet, Rose) — et de la zone géographique. Pour l'isolation des combles perdus, l'aide peut atteindre <strong>25 €/m²</strong> pour les foyers les plus modestes. Nous vérifions votre éligibilité et constituons le dossier gratuitement. Source&nbsp;: <a href="https://www.maprimerenov.gouv.fr" target="_blank" rel="noopener noreferrer" className="text-green-700 underline">maprimerenov.gouv.fr</a>.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="bg-stone-50 rounded-2xl border border-stone-100 px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Qu'est-ce que la prime CEE et est-elle cumulable avec MaPrimeRénov' ?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-stone-600 leading-relaxed">
                Les <strong>Certificats d'Économies d'Énergie (CEE)</strong>, aussi appelés "Coup de pouce Isolation", sont une aide obligatoire financée par les fournisseurs d'énergie (EDF, Engie, TotalEnergies…) instaurée par la loi POPE de 2005. Elle est <strong>totalement cumulable avec MaPrimeRénov'</strong> — c'est ce cumul qui permet dans la majorité des cas d'atteindre 100% de prise en charge. Pour l'isolation de combles, la prime CEE seule couvre en général entre <strong>15 et 25 €/m²</strong>. Aucune démarche à faire de votre côté&nbsp;: on gère l'attestation de fin de travaux et le versement. Source&nbsp;: <a href="https://www.ecologie.gouv.fr/dispositif-des-certificats-deconomies-denergie" target="_blank" rel="noopener noreferrer" className="text-green-700 underline">ecologie.gouv.fr</a>.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7" className="bg-stone-50 rounded-2xl border border-stone-100 px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Quand vais-je toucher l'aide ? Dois-je avancer l'argent ?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-stone-600 leading-relaxed">
                <strong>Non, aucune avance n'est demandée.</strong> Les aides MaPrimeRénov' et CEE sont directement déduites de votre facture&nbsp;: c'est le principe du <strong>"tiers payant"</strong> (versement direct à l'entreprise RGE). Concrètement, si votre reste à charge est de 0 €, vous ne payez rien. Le dossier MaPrimeRénov' est instruit par l'Anah sous 2 à 4 semaines après dépôt&nbsp;; nous nous occupons de tout, y compris de l'envoi de l'attestation de fin de travaux nécessaire au versement.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8" className="bg-stone-50 rounded-2xl border border-stone-100 px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Jusqu'à quand puis-je bénéficier de ces aides ?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-stone-600 leading-relaxed">
                La <strong>6ᵉ période des CEE court jusqu'au 31 décembre 2030</strong>, mais les barèmes sont révisés chaque année à la baisse à mesure que les objectifs d'économies sont atteints. MaPrimeRénov' est reconduit annuellement par l'État, avec des montants qui peuvent être révisés à la baisse — comme cela a été fait en 2024 et 2025. En parallèle, la <strong>Loi Climat et Résilience (2021)</strong> impose l'interdiction de louer les logements F dès 2028 et E dès 2034. Il est donc conseillé d'agir maintenant, tant que les aides sont au maximum et que la mise aux normes reste rentable.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-9" className="bg-stone-50 rounded-2xl border border-stone-100 px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Les économies sont-elles garanties ?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-stone-600 leading-relaxed">
                Les chiffres que nous présentons sont issus d'études officielles de l'INSEE et de l'Observatoire national de la rénovation énergétique, basées sur des données réelles de compteurs Linky et Gazpar. Les économies varient selon l'état initial de votre logement, mais sont systématiquement constatées après travaux.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-700 to-green-900 text-white relative overflow-hidden" data-testid="final-cta-section">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 
            className="text-4xl sm:text-5xl font-bold mb-6"
            style={{ fontFamily: 'Outfit, sans-serif', textWrap: 'balance' }}
          >
            Prêt à réduire vos factures ?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Testez votre éligibilité en 2 minutes et commencez à économiser dès maintenant. Un conseiller vous contactera en moins de 24h pour planifier votre visite technique gratuite.
          </p>
          <Button 
            onClick={() => setShowForm(true)}
            className="bg-white text-green-700 hover:bg-stone-100 rounded-full px-8 py-6 text-lg font-medium shadow-xl hover:shadow-2xl transition-all"
            data-testid="final-cta-button"
          >
            Vérifier mon éligibilité maintenant
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-white py-12 px-4 sm:px-6 lg:px-8" data-testid="footer">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Logo className="mb-4" />
              <p className="text-stone-400 text-sm">
                Expert en isolation thermique et rénovation énergétique depuis 2012. Plus de 10 ans d'expertise technique au service de votre confort.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>Liens rapides</h4>
              <ul className="space-y-2 text-stone-400 text-sm">
                <li><a href="#avantages" className="hover:text-white transition-colors">Avantages</a></li>
                <li><a href="#economies" className="hover:text-white transition-colors">Économies</a></li>
                <li><a href="#processus" className="hover:text-white transition-colors">Processus</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); document.querySelector('[data-testid="testimonials-section"]')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-white transition-colors">Avis</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>Certifications</h4>
              <ul className="space-y-2 text-stone-400 text-sm">
                <li className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  RGE Certifié
                </li>
                <li className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-green-500" />
                  Garantie Décennale
                </li>
                <li className="flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-green-500" />
                  Éco-responsable
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  ACERMI Certifié
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>Contact</h4>
              <ul className="space-y-3 text-stone-400 text-sm">
                <li>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=3+Av.+Marx+Dormoy+93140+Bondy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 hover:text-green-500 transition-colors group"
                    data-testid="footer-address-link"
                  >
                    <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-green-500" />
                    <span className="group-hover:underline" data-testid="footer-address">3 Av. Marx Dormoy<br/>93140 Bondy</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+33123456789"
                    className="flex items-center gap-2 hover:text-green-500 transition-colors group"
                    data-testid="footer-phone-link"
                  >
                    <Phone className="w-4 h-4 text-green-500" />
                    <span className="group-hover:underline">01 23 45 67 89</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:contact@ecoenergy.fr"
                    className="flex items-center gap-2 hover:text-green-500 transition-colors group"
                    data-testid="footer-email-link"
                  >
                    <Mail className="w-4 h-4 text-green-500" />
                    <span className="group-hover:underline">contact@ecoenergy.fr</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-stone-800 pt-8 text-center text-stone-400 text-sm space-y-2" data-testid="footer-legal">
            <p>© 2026 Eco Energy System. Tous droits réservés.</p>
            <p className="text-stone-500 text-xs">Société SAS · 2012 — SIREN 789 286 234</p>
          </div>
        </div>
      </footer>

      {/* Bouton WhatsApp Flottant + popup d'intro */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {showWhatsAppIntro && (
          <div
            className="relative bg-white rounded-2xl shadow-2xl border border-stone-100 p-4 max-w-[280px] animate-in fade-in slide-in-from-right-4 duration-500"
            data-testid="whatsapp-intro-popup"
          >
            <button
              type="button"
              onClick={() => setShowWhatsAppIntro(false)}
              className="absolute top-2 right-2 text-stone-400 hover:text-stone-700 transition-colors"
              aria-label="Fermer"
              data-testid="whatsapp-intro-close"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-start gap-3">
              <div className="bg-green-500 text-white p-2 rounded-full shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-stone-900 mb-1">
                  Une question ? Écrivez-nous 👋
                </p>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Notre équipe vous répond en <strong>moins de 5 min</strong> sur WhatsApp, du lundi au samedi.
                </p>
              </div>
            </div>
            <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-r border-b border-stone-100 rotate-45"></div>
          </div>
        )}

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center group relative"
          data-testid="whatsapp-button"
          aria-label="Contactez-nous sur WhatsApp"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="absolute right-full mr-3 bg-stone-900 text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Discutez avec nous
          </span>
          {/* Pulse ring pour attirer l'attention */}
          <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-40 pointer-events-none"></span>
        </a>
      </div>

      {/* Form Modal */}
      {showForm && <EligibilityForm onClose={() => setShowForm(false)} />}
      
      {/* Review Modal */}
      {showReviewModal && <AddReviewModal onClose={() => setShowReviewModal(false)} />}
      
      {/* Devis Modal */}
      {showDevisModal && <DevisModal onClose={() => setShowDevisModal(false)} />}
      
      {/* Lightbox Modal pour les images */}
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

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/logo-download" element={<LogoDownload />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
