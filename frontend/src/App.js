import React, { useState } from 'react';
import '@/App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Logo } from './components/Logo';
import { EligibilityForm } from './components/EligibilityForm';
import { AddReviewModal } from './components/AddReviewModal';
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
  MessageCircle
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

const Home = () => {
  const [showForm, setShowForm] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50" style={{ fontFamily: 'DM Sans, sans-serif' }}>
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-xl shadow-lg' : 'bg-transparent'
        }`}
        data-testid="header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Logo />
            <nav className="hidden md:flex items-center gap-8">
              <a href="#avantages" className="text-stone-600 hover:text-green-700 transition-colors">Avantages</a>
              <a href="#economies" className="text-stone-600 hover:text-green-700 transition-colors">Économies</a>
              <a href="#processus" className="text-stone-600 hover:text-green-700 transition-colors">Processus</a>
              <a href="#faq" className="text-stone-600 hover:text-green-700 transition-colors">FAQ</a>
              <Button 
                onClick={() => setShowForm(true)}
                className="bg-green-700 hover:bg-green-800 text-white rounded-full px-6 py-3"
                data-testid="header-cta-button"
              >
                Tester mon éligibilité
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-stone-50 via-stone-100 to-stone-200 relative overflow-hidden"
        data-testid="hero-section"
      >
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                <Sparkles className="w-4 h-4 inline mr-2" />
                Offre limitée 2026
              </div>
              
              <h1 
                className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight"
                style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917', textWrap: 'balance' }}
                data-testid="hero-title"
              >
                Isolation à{' '}
                <span className="relative inline-block">
                  <span className="text-amber-500">1€</span>
                  <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 100 8" preserveAspectRatio="none">
                    <path d="M0,4 Q25,0 50,4 T100,4" fill="none" stroke="#F59E0B" strokeWidth="3"/>
                  </svg>
                </span>
              </h1>

              <p className="text-xl text-stone-600 leading-relaxed" data-testid="hero-description">
                Réduisez vos factures d'énergie jusqu'à <strong>16%</strong> avec notre solution d'isolation thermique professionnelle. Économisez jusqu'à <strong>114€ par an</strong> tout en protégeant la planète.
              </p>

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
              <div className="flex flex-wrap items-center gap-6 pt-4">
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
            {/* Card 1 - Large */}
            <div className="md:col-span-2 bg-white border border-stone-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-start gap-6">
                <div className="bg-green-100 p-4 rounded-2xl">
                  <Euro className="w-8 h-8 text-green-700" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                    Seulement 1€ symbolique
                  </h3>
                  <p className="text-stone-600 leading-relaxed mb-4">
                    Grâce aux aides de l'État et aux Certificats d'Économie d'Énergie (CEE), votre isolation ne vous coûte qu'un euro symbolique. Aucune avance de frais, aucune surprise.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-stone-600">
                      <Check className="w-5 h-5 text-green-700" />
                      Aucune avance de frais
                    </li>
                    <li className="flex items-center gap-2 text-stone-600">
                      <Check className="w-5 h-5 text-green-700" />
                      Éligibilité selon vos revenus
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Card 2 */}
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

            {/* Card 3 */}
            <div className="bg-white border border-stone-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-blue-100 p-4 rounded-2xl w-fit mb-4">
                <ThermometerSnowflake className="w-8 h-8 text-blue-700" />
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                Confort thermique
              </h3>
              <p className="text-stone-600 leading-relaxed">
                Fini les courants d'air et les variations de température. Profitez d'une chaleur homogène en hiver et de fraîcheur en été.
              </p>
            </div>

            {/* Card 4 - Large with image */}
            <div className="md:col-span-2 bg-gradient-to-br from-green-700 to-green-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 relative h-64">
              <img 
                src="https://images.unsplash.com/photo-1654613698275-b0930ef9570f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHw0fHxoYXBweSUyMGZyZW5jaCUyMGZhbWlseSUyMHNhdmluZyUyMG1vbmV5JTIwZW5lcmd5JTIwYmlsbHN8ZW58MHx8fHwxNzY4NzY0ODU4fDA&ixlib=rb-4.1.0&q=85"
                alt="Famille heureuse"
                className="absolute inset-0 w-full h-full object-cover opacity-20"
              />
              <div className="relative z-10 p-8 h-full flex flex-col justify-center">
                <h3 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Protégez la planète
                </h3>
                <p className="text-white/90 text-lg leading-relaxed">
                  Réduisez votre empreinte carbone et participez à la transition énergétique. Chaque maison isolée, c'est des tonnes de CO₂ évitées.
                </p>
              </div>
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
                  Nos Solutions d'Isolation
                </h3>
                <p className="text-stone-600 leading-relaxed mb-6">
                  Nous proposons deux méthodes d'isolation professionnelle pour les combles perdus, utilisant des matériaux certifiés ACERMI pour une efficacité maximale.
                </p>
                <div className="space-y-4">
                  <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                    <h4 className="font-semibold text-green-900 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                      Isolation par DÉROULÉ
                    </h4>
                    <p className="text-sm text-stone-600">
                      Marque URSA SOUFL'R ROLL K280 • Certification ACERMI 03/058/087
                    </p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                    <h4 className="font-semibold text-green-900 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                      Isolation par SOUFFLAGE
                    </h4>
                    <p className="text-sm text-stone-600">
                      Marque URSA SOUFL'R 47 • Certification ACERMI 14/D/58/950
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-stone-600 pt-2">
                    <Check className="w-5 h-5 text-green-700" />
                    <span className="text-sm">Installation par artisans RGE certifiés - Garantie décennale incluse</span>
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
              Plus de 2 500 familles satisfaites depuis 2010
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Avis 1 - CHEHLAFI A. avec 2 images */}
            <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="flex mb-4">
                {[1,2,3,4,5].map(star => (
                  <svg key={star} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <div className="grid grid-cols-2 gap-2 mb-4">
                <img 
                  src="https://customer-assets.emergentagent.com/job_isolation-euro/artifacts/aus0b30c_97.png" 
                  alt="Installation isolation" 
                  className="w-full h-32 object-cover rounded-lg"
                />
                <img 
                  src="https://customer-assets.emergentagent.com/job_isolation-euro/artifacts/ivg2kxs0_97.jpg" 
                  alt="Installation isolation" 
                  className="w-full h-32 object-cover rounded-lg"
                />
              </div>

              <p className="text-stone-600 mb-4 italic">
                "J'avais peur de l'arnaque au début mais franchement nickel. Ils sont venus à l'heure et ont fini en une matinée. Top."
              </p>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">
                  CA
                </div>
                <div>
                  <p className="font-semibold text-sm">CHEHLAFI A.</p>
                  <p className="text-xs text-stone-500">Lyon - Janvier 2025</p>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-stone-100">
                <Check className="w-4 h-4 text-green-700" />
                <span className="text-xs text-green-700 font-medium">Avis vérifié par l'administration</span>
              </div>
            </div>

            {/* Avis 2 - ORCHEL R. avec 2 images */}
            <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="flex mb-4">
                {[1,2,3,4,5].map(star => (
                  <svg key={star} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <div className="grid grid-cols-2 gap-2 mb-4">
                <img 
                  src="https://customer-assets.emergentagent.com/job_isolation-euro/artifacts/y4corwmi_22.jpg" 
                  alt="Installation isolation" 
                  className="w-full h-32 object-cover rounded-lg"
                />
                <img 
                  src="https://customer-assets.emergentagent.com/job_isolation-euro/artifacts/pfj6cscg_2.jpg" 
                  alt="Installation isolation" 
                  className="w-full h-32 object-cover rounded-lg"
                />
              </div>

              <p className="text-stone-600 mb-4 italic">
                "Dossier facile à monter et équipe sympa sur place. J'ai bien payé 1€ comme prévu donc je recommande."
              </p>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">
                  OR
                </div>
                <div>
                  <p className="font-semibold text-sm">ORCHEL R.</p>
                  <p className="text-xs text-stone-500">Toulouse - Décembre 2024</p>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-stone-100">
                <Check className="w-4 h-4 text-green-700" />
                <span className="text-xs text-green-700 font-medium">Avis vérifié par l'administration</span>
              </div>
            </div>

            {/* Avis 3 - SABAS J. sans images */}
            <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="flex mb-4">
                {[1,2,3,4,5].map(star => (
                  <svg key={star} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-stone-600 mb-4 italic">
                "Vraiment efficace pour le froid. Ils ont laissé le chantier propre en partant, merci à l'équipe."
              </p>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">
                  SJ
                </div>
                <div>
                  <p className="font-semibold text-sm">SABAS J.</p>
                  <p className="text-xs text-stone-500">Nantes - Novembre 2024</p>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-stone-100">
                <Check className="w-4 h-4 text-green-700" />
                <span className="text-xs text-green-700 font-medium">Avis vérifié par l'administration</span>
              </div>
            </div>
          </div>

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
          <div className="bg-white border border-stone-100 rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-center mb-8" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
              Nos Certifications et Garanties
            </h3>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-10 h-10 text-green-700" />
                </div>
                <h4 className="font-semibold mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>RGE Certifié</h4>
                <p className="text-sm text-stone-600">Reconnu Garant de l'Environnement</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-10 h-10 text-green-700" />
                </div>
                <h4 className="font-semibold mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>Garantie Décennale</h4>
                <p className="text-sm text-stone-600">Protection assurance 10 ans</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-10 h-10 text-green-700" />
                </div>
                <h4 className="font-semibold mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>ACERMI</h4>
                <p className="text-sm text-stone-600">Matériaux certifiés qualité</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-10 h-10 text-green-700" />
                </div>
                <h4 className="font-semibold mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>Éco-responsable</h4>
                <p className="text-sm text-stone-600">Engagement environnemental</p>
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
              Tout ce que vous devez savoir sur l'isolation à 1€
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-stone-50 rounded-2xl border border-stone-100 px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Qui est éligible à l'isolation à 1€ ?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-stone-600 leading-relaxed">
                L'éligibilité dépend de vos revenus fiscaux, du nombre d'occupants et de votre zone géographique (barèmes ANAH). Les propriétaires et locataires de maisons individuelles construites depuis plus de 2 ans sont concernés. Utilisez notre formulaire pour vérifier instantanément votre éligibilité.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-stone-50 rounded-2xl border border-stone-100 px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Quels types d'isolation proposez-vous ?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-stone-600 leading-relaxed">
                Nous sommes spécialisés dans l'isolation des combles perdus avec deux techniques professionnelles : le déroulé (URSA SOUFL'R ROLL K280 - ACERMI 03/058/087) et le soufflage (URSA SOUFL'R 47 - ACERMI 14/D/58/950). Ces méthodes garantissent une résistance thermique optimale et des économies d'énergie durables.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-stone-50 rounded-2xl border border-stone-100 px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Combien de temps durent les travaux ?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-stone-600 leading-relaxed">
                L'isolation des combles perdus se réalise en une seule journée. Nos équipes certifiées RGE travaillent rapidement et proprement, avec un minimum de nuisances pour votre quotidien. Vous pouvez réintégrer votre logement le soir même.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-stone-50 rounded-2xl border border-stone-100 px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Y a-t-il vraiment 0€ à avancer ?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-stone-600 leading-relaxed">
                Oui, pour les ménages éligibles selon les barèmes de revenus, vous ne payez qu'1€ symbolique. Aucune avance de frais n'est nécessaire. Nous nous occupons de toutes les démarches administratives pour les aides CEE et les subventions de l'État.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-stone-50 rounded-2xl border border-stone-100 px-6">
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

      {/* Section Témoignages et Certificats */}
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
              Plus de 2 500 familles satisfaites depuis 2010
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Avis 1 */}
            <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="flex mb-4">
                {[1,2,3,4,5].map(star => (
                  <svg key={star} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-stone-600 mb-4 italic">
                "Travail impeccable, réalisé en une journée comme promis. Notre maison est beaucoup plus confortable et nos factures ont baissé de 12%. Je recommande !"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">
                  MR
                </div>
                <div>
                  <p className="font-semibold text-sm">Marie R.</p>
                  <p className="text-xs text-stone-500">Lyon - Janvier 2025</p>
                </div>
              </div>
            </div>

            {/* Avis 2 */}
            <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="flex mb-4">
                {[1,2,3,4,5].map(star => (
                  <svg key={star} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-stone-600 mb-4 italic">
                "Équipe très professionnelle, matériaux de qualité. Le conseiller a pris le temps de tout m'expliquer. Vraiment 1€ à payer, aucune surprise !"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">
                  JD
                </div>
                <div>
                  <p className="font-semibold text-sm">Jean D.</p>
                  <p className="text-xs text-stone-500">Toulouse - Décembre 2024</p>
                </div>
              </div>
            </div>

            {/* Avis 3 */}
            <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <div className="flex mb-4">
                {[1,2,3,4,5].map(star => (
                  <svg key={star} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-stone-600 mb-4 italic">
                "Fini les courants d'air ! L'isolation par soufflage a transformé notre maison. Le chantier était propre et rapide. Merci à toute l'équipe."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">
                  SP
                </div>
                <div>
                  <p className="font-semibold text-sm">Sophie P.</p>
                  <p className="text-xs text-stone-500">Nantes - Novembre 2024</p>
                </div>
              </div>
            </div>
          </div>

          {/* Certificats et garanties */}
          <div className="bg-white border border-stone-100 rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-center mb-8" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
              Nos Certifications et Garanties
            </h3>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-10 h-10 text-green-700" />
                </div>
                <h4 className="font-semibold mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>RGE Certifié</h4>
                <p className="text-sm text-stone-600">Reconnu Garant de l'Environnement</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-10 h-10 text-green-700" />
                </div>
                <h4 className="font-semibold mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>Garantie Décennale</h4>
                <p className="text-sm text-stone-600">Protection assurance 10 ans</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-10 h-10 text-green-700" />
                </div>
                <h4 className="font-semibold mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>ACERMI</h4>
                <p className="text-sm text-stone-600">Matériaux certifiés qualité</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-10 h-10 text-green-700" />
                </div>
                <h4 className="font-semibold mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>Éco-responsable</h4>
                <p className="text-sm text-stone-600">Engagement environnemental</p>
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
            Testez votre éligibilité en 2 minutes et commencez à économiser dès maintenant. Un conseiller vous contactera sous 48h pour planifier votre visite technique gratuite.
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
                Expert en isolation thermique et rénovation énergétique depuis 2010.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>Liens rapides</h4>
              <ul className="space-y-2 text-stone-400 text-sm">
                <li><a href="#avantages" className="hover:text-white transition-colors">Avantages</a></li>
                <li><a href="#economies" className="hover:text-white transition-colors">Économies</a></li>
                <li><a href="#processus" className="hover:text-white transition-colors">Processus</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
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
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>Contact</h4>
              <ul className="space-y-2 text-stone-400 text-sm">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  01 23 45 67 89
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  contact@ecoenergy.fr
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-stone-800 pt-8 text-center text-stone-400 text-sm">
            <p>© 2025 Eco Energy System. Tous droits réservés.</p>
          </div>
        </div>
      </footer>

      {/* Form Modal */}
      {showForm && <EligibilityForm onClose={() => setShowForm(false)} />}
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
