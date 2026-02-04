import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Building2, Calendar, Ruler, MapPin, Users, DollarSign, User, Mail, Phone, CheckCircle, AlertCircle, Flame } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const getZoneFromPostalCode = (postalCode) => {
  const code = parseInt(postalCode.substring(0, 2));
  if ([75, 77, 78, 91, 92, 93, 94, 95].includes(code)) return 'ile_de_france';
  return 'province';
};

// Zone climatique H1 = Nord et Est de la France (plus froid = plus d'aides)
const getClimaticZone = (postalCode) => {
  const code = parseInt(postalCode.substring(0, 2));
  // Zone H1 : départements du Nord, Est, Centre-Est, Île-de-France
  const zoneH1 = [1, 2, 3, 7, 8, 10, 14, 15, 18, 21, 23, 25, 27, 28, 36, 37, 38, 39, 41, 42, 43, 45, 
                  51, 52, 54, 55, 57, 58, 59, 60, 61, 62, 63, 67, 68, 69, 70, 71, 73, 74, 75, 76, 
                  77, 78, 80, 88, 89, 90, 91, 92, 93, 94, 95];
  if (zoneH1.includes(code)) return 'H1';
  // Zone H2 : Ouest et Sud-Ouest
  const zoneH2 = [16, 17, 19, 22, 24, 29, 33, 35, 40, 44, 47, 49, 50, 53, 56, 64, 65, 72, 79, 85, 86, 87];
  if (zoneH2.includes(code)) return 'H2';
  // Zone H3 : Méditerranée
  return 'H3';
};

const checkEligibilityLocal = (annual_income, occupants, postal_code, construction_year, housing_type) => {
  if (housing_type !== 'maison') return false;
  if (construction_year && new Date().getFullYear() - construction_year < 2) return false;
  
  const zone = getZoneFromPostalCode(postal_code);
  const income_thresholds_province = { 1: 16470, 2: 24145, 3: 29060, 4: 33930, 5: 38810 };
  const income_thresholds_idf = { 1: 22460, 2: 32970, 3: 39650, 4: 46340, 5: 53030 };
  const thresholds = zone === "ile_de_france" ? income_thresholds_idf : income_thresholds_province;
  
  let threshold;
  if (occupants > 5) {
    const base_threshold = thresholds[5];
    const extra_per_person = zone === "ile_de_france" ? 6670 : 4770;
    threshold = base_threshold + (occupants - 5) * extra_per_person;
  } else {
    threshold = thresholds[occupants] || thresholds[5];
  }
  
  return annual_income <= threshold;
};

export const EligibilityForm = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [isEligible, setIsEligible] = useState(null);
  const [climaticZone, setClimaticZone] = useState(null);
  
  const [formData, setFormData] = useState({
    housing_type: '', ownership_status: '', construction_year: '', surface: '',
    postal_code: '', heating_type: '', annual_income: '', occupants: '',
    first_name: '', last_name: '', email: '', phone: ''
  });

  const updateFormData = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

  useEffect(() => {
    if (step === 4 && formData.annual_income && formData.occupants && formData.postal_code && formData.housing_type) {
      const eligible = checkEligibilityLocal(
        parseInt(formData.annual_income), parseInt(formData.occupants), formData.postal_code,
        formData.construction_year ? parseInt(formData.construction_year) : null, formData.housing_type
      );
      setIsEligible(eligible);
      setClimaticZone(getClimaticZone(formData.postal_code));
    }
  }, [step, formData]);

  const nextStep = () => { if (step < 4) setStep(step + 1); };
  const prevStep = () => { if (step > 1) setStep(step - 1); };

  // Fonction pour obtenir le message d'éligibilité
  const getEligibilityTitle = () => {
    if (isEligible && climaticZone === 'H1') {
      return 'Félicitations ! Éligibilité Maximale (Zone H1)';
    }
    return isEligible ? 'Félicitations ! Vous êtes éligible aux Aides Maximales' : 'Éligibilité partielle';
  };

  const getEligibilityMessage = () => {
    if (isEligible && climaticZone === 'H1') {
      return 'Votre zone climatique H1 vous donne droit aux aides les plus élevées. Complétez vos coordonnées pour être recontacté en moins de 24h.';
    }
    return isEligible 
      ? 'Vous pouvez bénéficier des aides maximales pour couvrir vos travaux. Complétez vos coordonnées pour être recontacté en moins de 24h.'
      : 'Vous pourriez être éligible à des aides partielles. Nos conseillers étudieront votre dossier.';
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const zone = getZoneFromPostalCode(formData.postal_code);
      const payload = {
        ...formData, surface: parseInt(formData.surface), annual_income: parseInt(formData.annual_income),
        occupants: parseInt(formData.occupants), construction_year: formData.construction_year ? parseInt(formData.construction_year) : null, zone
      };
      const response = await axios.post(`${API}/eligibility`, payload);
      setResult(response.data);
      setStep(5);
    } catch (error) {
      console.error('Erreur:', error);
      alert('Une erreur est survenue.');
    } finally {
      setLoading(false);
    }
  };

  const canProceed = () => {
    switch(step) {
      case 1: return formData.housing_type && formData.ownership_status;
      case 2: return formData.surface && formData.postal_code && formData.heating_type;
      case 3: return formData.annual_income && formData.occupants;
      case 4: return formData.first_name && formData.last_name && formData.email && formData.phone;
      default: return false;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white/90 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-8">
          {step <= 4 && (
            <div className="mb-8">
              <div className="flex justify-between mb-2">
                {[1, 2, 3, 4].map((s) => (
                  <div key={s} className={`w-1/4 h-2 rounded-full mx-1 transition-colors ${s <= step ? 'bg-green-700' : 'bg-stone-200'}`} />
                ))}
              </div>
              <p className="text-sm text-stone-600 text-center">Étape {step} sur 4</p>
            </div>
          )}

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>Votre Logement</h2>
                  <p className="text-stone-600">Dites-nous en plus sur votre habitation</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label className="text-base mb-3 block">Type de logement</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <button type="button" onClick={() => updateFormData('housing_type', 'maison')}
                        className={`p-6 rounded-xl border-2 transition-all ${formData.housing_type === 'maison' ? 'border-green-700 bg-green-50' : 'border-stone-200 hover:border-green-700/50'}`}>
                        <Home className="w-8 h-8 mx-auto mb-2 text-green-700" />
                        <p className="font-medium">Maison Individuelle</p>
                      </button>
                      <button type="button" disabled className="p-6 rounded-xl border-2 border-stone-200 opacity-50 cursor-not-allowed">
                        <Building2 className="w-8 h-8 mx-auto mb-2 text-stone-400" />
                        <p className="font-medium text-stone-500">Appartement</p>
                        <p className="text-xs text-stone-400 mt-1">Non éligible</p>
                      </button>
                    </div>
                  </div>
                  <div>
                    <Label className="text-base mb-3 block">Vous êtes</Label>
                    <RadioGroup value={formData.ownership_status} onValueChange={(val) => updateFormData('ownership_status', val)}>
                      <div className="flex items-center space-x-2 p-4 rounded-xl border border-stone-200 hover:border-green-700/50 transition-colors">
                        <RadioGroupItem value="proprietaire" id="proprietaire" />
                        <Label htmlFor="proprietaire" className="flex-1 cursor-pointer">Propriétaire</Label>
                      </div>
                      <div className="flex items-center space-x-2 p-4 rounded-xl border border-stone-200 hover:border-green-700/50 transition-colors">
                        <RadioGroupItem value="locataire" id="locataire" />
                        <Label htmlFor="locataire" className="flex-1 cursor-pointer">Locataire</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>Caractéristiques</h2>
                  <p className="text-stone-600">Détails de votre logement</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="construction_year" className="text-base mb-2 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-green-700" />Année de construction (optionnel)
                    </Label>
                    <Input id="construction_year" type="number" placeholder="Ex: 1990" value={formData.construction_year}
                      onChange={(e) => updateFormData('construction_year', e.target.value)} className="rounded-xl" />
                    <p className="text-xs text-stone-500 mt-1">Le logement doit avoir plus de 2 ans</p>
                  </div>
                  <div>
                    <Label htmlFor="surface" className="text-base mb-2 flex items-center gap-2">
                      <Ruler className="w-4 h-4 text-green-700" />Surface habitable (m²) *
                    </Label>
                    <Input id="surface" type="number" placeholder="Ex: 120" value={formData.surface}
                      onChange={(e) => updateFormData('surface', e.target.value)} required className="rounded-xl" />
                  </div>
                  <div>
                    <Label htmlFor="postal_code" className="text-base mb-2 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-green-700" />Code postal *
                    </Label>
                    <Input id="postal_code" type="text" placeholder="Ex: 69001" value={formData.postal_code}
                      onChange={(e) => updateFormData('postal_code', e.target.value)} required className="rounded-xl" />
                  </div>
                  <div>
                    <Label htmlFor="heating_type" className="text-base mb-2 flex items-center gap-2">
                      <Flame className="w-4 h-4 text-green-700" />Type de chauffage actuel *
                    </Label>
                    <Select value={formData.heating_type} onValueChange={(val) => updateFormData('heating_type', val)}>
                      <SelectTrigger className="rounded-xl"><SelectValue placeholder="Sélectionnez votre type de chauffage" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="electricite">Électricité</SelectItem>
                        <SelectItem value="gaz">Gaz</SelectItem>
                        <SelectItem value="fioul">Fioul</SelectItem>
                        <SelectItem value="bois">Bois</SelectItem>
                        <SelectItem value="pompe_chaleur">Pompe à chaleur</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>Votre Foyer</h2>
                  <p className="text-stone-600">Informations sur votre situation</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="annual_income" className="text-base mb-2 flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-green-700" />Tranche de revenus annuels *
                    </Label>
                    <Select value={formData.annual_income} onValueChange={(val) => updateFormData('annual_income', val)}>
                      <SelectTrigger className="rounded-xl"><SelectValue placeholder="Sélectionnez votre tranche" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15000">Moins de 15 000€</SelectItem>
                        <SelectItem value="20000">15 000€ - 25 000€</SelectItem>
                        <SelectItem value="30000">25 000€ - 35 000€</SelectItem>
                        <SelectItem value="40000">35 000€ - 45 000€</SelectItem>
                        <SelectItem value="50000">Plus de 45 000€</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-stone-500 mt-1">Revenu fiscal de référence</p>
                  </div>
                  <div>
                    <Label htmlFor="occupants" className="text-base mb-2 flex items-center gap-2">
                      <Users className="w-4 h-4 text-green-700" />Nombre d'occupants *
                    </Label>
                    <Select value={formData.occupants} onValueChange={(val) => updateFormData('occupants', val)}>
                      <SelectTrigger className="rounded-xl"><SelectValue placeholder="Nombre de personnes" /></SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                          <SelectItem key={num} value={num.toString()}>{num} {num === 1 ? 'personne' : 'personnes'}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                {isEligible !== null && (
                  <div className={`p-6 rounded-2xl ${isEligible ? 'bg-green-50 border-2 border-green-700' : 'bg-amber-50 border-2 border-amber-600'}`}>
                    <div className="flex items-start gap-4">
                      {isEligible ? <CheckCircle className="w-8 h-8 text-green-700 flex-shrink-0 mt-1" /> : <AlertCircle className="w-8 h-8 text-amber-600 flex-shrink-0 mt-1" />}
                      <div>
                        <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: isEligible ? '#166534' : '#D97706' }}>
                          {isEligible ? 'Félicitations ! Vous êtes éligible aux Aides Maximales' : 'Éligibilité partielle'}
                        </h3>
                        <p className="text-sm" style={{ color: isEligible ? '#166534' : '#92400E' }}>
                          {isEligible 
                            ? 'Vous pouvez bénéficier des aides maximales pour couvrir vos travaux. Complétez vos coordonnées pour être recontacté en moins de 24h.'
                            : 'Vous pourriez être éligible à des aides partielles. Nos conseillers étudieront votre dossier.'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                <div>
                  <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>Vos Coordonnées</h2>
                  <p className="text-stone-600">Pour vous recontacter avec les détails</p>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="first_name" className="text-base mb-2 flex items-center gap-2">
                        <User className="w-4 h-4 text-green-700" />Prénom *
                      </Label>
                      <Input id="first_name" type="text" placeholder="Jean" value={formData.first_name}
                        onChange={(e) => updateFormData('first_name', e.target.value)} required className="rounded-xl" />
                    </div>
                    <div>
                      <Label htmlFor="last_name" className="text-base mb-2">Nom *</Label>
                      <Input id="last_name" type="text" placeholder="Dupont" value={formData.last_name}
                        onChange={(e) => updateFormData('last_name', e.target.value)} required className="rounded-xl" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-base mb-2 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-green-700" />Email *
                    </Label>
                    <Input id="email" type="email" placeholder="jean.dupont@example.com" value={formData.email}
                      onChange={(e) => updateFormData('email', e.target.value)} required className="rounded-xl" />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-base mb-2 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-green-700" />Téléphone *
                    </Label>
                    <Input id="phone" type="tel" placeholder="06 12 34 56 78" value={formData.phone}
                      onChange={(e) => updateFormData('phone', e.target.value)} required className="rounded-xl" />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 5 && result && (
              <motion.div key="step5" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-6">
                <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center ${result.is_eligible ? 'bg-green-100' : 'bg-amber-100'}`}>
                  {result.is_eligible ? (
                    <svg className="w-12 h-12 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-12 h-12 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                    {result.is_eligible ? 'Demande envoyée !' : 'Demande reçue'}
                  </h2>
                  <p className="text-stone-600 text-lg">
                    {result.is_eligible
                      ? 'Vous êtes éligible aux aides maximales. Un conseiller va vous contacter sous 48h.'
                      : 'Un conseiller va étudier votre dossier et vous proposer la meilleure solution.'}
                  </p>
                </div>
                <div className="bg-stone-50 rounded-xl p-6 text-left">
                  <h3 className="font-semibold mb-3" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>Prochaines étapes :</h3>
                  <ul className="space-y-2 text-stone-600">
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold">1.</span><span>Un conseiller vous contactera sous 48h</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold">2.</span><span>Visite technique gratuite</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold">3.</span><span>Devis personnalisé et montage du dossier d'aides</span></li>
                    <li className="flex items-start gap-2"><span className="text-green-700 font-bold">4.</span><span>Installation par artisans RGE</span></li>
                  </ul>
                </div>
                <Button onClick={onClose} className="w-full bg-green-700 hover:bg-green-800 text-white rounded-full px-8 py-6 text-lg font-medium shadow-lg">Fermer</Button>
              </motion.div>
            )}
          </AnimatePresence>

          {step <= 4 && (
            <div className="flex gap-4 mt-8">
              {step > 1 && <Button onClick={prevStep} variant="outline" className="flex-1 rounded-full px-6 py-6">Retour</Button>}
              {step < 4 ? (
                <Button onClick={nextStep} disabled={!canProceed()} className="flex-1 bg-green-700 hover:bg-green-800 text-white rounded-full px-6 py-6">Continuer</Button>
              ) : (
                <Button onClick={handleSubmit} disabled={!canProceed() || loading} className="flex-1 bg-green-700 hover:bg-green-800 text-white rounded-full px-6 py-6">
                  {loading ? 'Envoi...' : 'Envoyer ma demande'}
                </Button>
              )}
            </div>
          )}

          {step <= 4 && (
            <button onClick={onClose} className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};