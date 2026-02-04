import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Building2, Calendar, Ruler, MapPin, Users, DollarSign, User, Mail, Phone, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Helper function to check eligibility locally (same logic as backend)
const checkEligibilityLocal = (annual_income, occupants, zone, construction_year) => {
  // Le logement doit avoir plus de 2 ans
  if (construction_year && new Date().getFullYear() - construction_year < 2) {
    return false;
  }
  
  // Barèmes ANAH 2025 pour revenus très modestes (Province)
  const income_thresholds_province = {
    1: 16470,
    2: 24145,
    3: 29060,
    4: 33930,
    5: 38810,
  };
  
  // Barèmes ANAH 2025 pour revenus très modestes (Île-de-France)
  const income_thresholds_idf = {
    1: 22460,
    2: 32970,
    3: 39650,
    4: 46340,
    5: 53030,
  };
  
  // Sélectionner le bon barème
  const thresholds = zone === "ile_de_france" ? income_thresholds_idf : income_thresholds_province;
  
  // Ajustement pour plus de 5 occupants
  let threshold;
  if (occupants > 5) {
    const base_threshold = thresholds[5];
    const extra_per_person = zone === "ile_de_france" ? 6670 : 4770;
    threshold = base_threshold + (occupants - 5) * extra_per_person;
  } else {
    threshold = thresholds[occupants] || thresholds[5];
  }
  
  // Vérifier si le revenu est inférieur au seuil
  return annual_income <= threshold;
};

export const EligibilityForm = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [isEligible, setIsEligible] = useState(null);
  
  const [formData, setFormData] = useState({
    housing_type: '',
    ownership_status: '',
    construction_year: '',
    surface: '',
    postal_code: '',
    heating_type: '',
    annual_income: '',
    occupants: '',
    first_name: '',
    last_name: '',
    email: '',
    phone: ''
  });

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Check eligibility when step 3 is completed
  useEffect(() => {
    if (step === 4 && formData.annual_income && formData.occupants && formData.zone) {
      const eligible = checkEligibilityLocal(
        parseInt(formData.annual_income),
        parseInt(formData.occupants),
        formData.zone,
        formData.construction_year ? parseInt(formData.construction_year) : null
      );
      setIsEligible(eligible);
    }
  }, [step, formData.annual_income, formData.occupants, formData.zone, formData.construction_year]);

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const payload = {
        ...formData,
        surface: parseInt(formData.surface),
        annual_income: parseInt(formData.annual_income),
        occupants: parseInt(formData.occupants),
        construction_year: formData.construction_year ? parseInt(formData.construction_year) : null
      };
      
      const response = await axios.post(`${API}/eligibility`, payload);
      setResult(response.data);
      setStep(5);
    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
      alert('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  const canProceed = () => {
    switch(step) {
      case 1:
        return formData.housing_type && formData.ownership_status;
      case 2:
        return formData.surface && formData.zone;
      case 3:
        return formData.annual_income && formData.occupants;
      case 4:
        return formData.first_name && formData.last_name && formData.email && formData.phone && formData.postal_code;
      default:
        return false;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" data-testid="eligibility-form-modal">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white/90 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="p-8">
          {/* Progress bar */}
          {step <= 4 && (
            <div className="mb-8">
              <div className="flex justify-between mb-2">
                {[1, 2, 3, 4].map((s) => (
                  <div
                    key={s}
                    className={`w-1/4 h-2 rounded-full mx-1 transition-colors ${
                      s <= step ? 'bg-green-700' : 'bg-stone-200'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-stone-600 text-center" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                Étape {step} sur 4
              </p>
            </div>
          )}

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                    Votre Logement
                  </h2>
                  <p className="text-stone-600" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    Dites-nous en plus sur votre habitation
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label className="text-base mb-3 block" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      Type de logement
                    </Label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => updateFormData('housing_type', 'maison')}
                        className={`p-6 rounded-xl border-2 transition-all ${
                          formData.housing_type === 'maison'
                            ? 'border-green-700 bg-green-50'
                            : 'border-stone-200 hover:border-green-700/50'
                        }`}
                        data-testid="housing-type-maison"
                      >
                        <Home className="w-8 h-8 mx-auto mb-2 text-green-700" />
                        <p className="font-medium" style={{ fontFamily: 'DM Sans, sans-serif' }}>Maison</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => updateFormData('housing_type', 'appartement')}
                        className={`p-6 rounded-xl border-2 transition-all ${
                          formData.housing_type === 'appartement'
                            ? 'border-green-700 bg-green-50'
                            : 'border-stone-200 hover:border-green-700/50'
                        }`}
                        data-testid="housing-type-appartement"
                      >
                        <Building2 className="w-8 h-8 mx-auto mb-2 text-green-700" />
                        <p className="font-medium" style={{ fontFamily: 'DM Sans, sans-serif' }}>Appartement</p>
                      </button>
                    </div>
                  </div>

                  <div>
                    <Label className="text-base mb-3 block" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      Vous êtes
                    </Label>
                    <RadioGroup value={formData.ownership_status} onValueChange={(val) => updateFormData('ownership_status', val)}>
                      <div className="flex items-center space-x-2 p-4 rounded-xl border border-stone-200 hover:border-green-700/50 transition-colors">
                        <RadioGroupItem value="proprietaire" id="proprietaire" data-testid="ownership-proprietaire" />
                        <Label htmlFor="proprietaire" className="flex-1 cursor-pointer" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                          Propriétaire
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-4 rounded-xl border border-stone-200 hover:border-green-700/50 transition-colors">
                        <RadioGroupItem value="locataire" id="locataire" data-testid="ownership-locataire" />
                        <Label htmlFor="locataire" className="flex-1 cursor-pointer" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                          Locataire
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                    Caractéristiques
                  </h2>
                  <p className="text-stone-600" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    Détails de votre logement
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="construction_year" className="text-base mb-2 flex items-center gap-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      <Calendar className="w-4 h-4 text-green-700" />
                      Année de construction (optionnel)
                    </Label>
                    <Input
                      id="construction_year"
                      type="number"
                      placeholder="Ex: 1990"
                      value={formData.construction_year}
                      onChange={(e) => updateFormData('construction_year', e.target.value)}
                      className="rounded-xl border-stone-200 focus:border-green-700"
                      data-testid="construction-year-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="surface" className="text-base mb-2 flex items-center gap-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      <Ruler className="w-4 h-4 text-green-700" />
                      Surface habitable (m²) *
                    </Label>
                    <Input
                      id="surface"
                      type="number"
                      placeholder="Ex: 120"
                      value={formData.surface}
                      onChange={(e) => updateFormData('surface', e.target.value)}
                      className="rounded-xl border-stone-200 focus:border-green-700"
                      required
                      data-testid="surface-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="zone" className="text-base mb-2 flex items-center gap-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      <MapPin className="w-4 h-4 text-green-700" />
                      Zone géographique *
                    </Label>
                    <Select value={formData.zone} onValueChange={(val) => updateFormData('zone', val)}>
                      <SelectTrigger className="rounded-xl border-stone-200" data-testid="zone-select">
                        <SelectValue placeholder="Sélectionnez votre zone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="province" data-testid="zone-province">Province</SelectItem>
                        <SelectItem value="ile_de_france" data-testid="zone-idf">Île-de-France</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                    Votre Foyer
                  </h2>
                  <p className="text-stone-600" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    Informations sur votre situation
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="annual_income" className="text-base mb-2 flex items-center gap-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      <DollarSign className="w-4 h-4 text-green-700" />
                      Revenu fiscal de référence annuel (€) *
                    </Label>
                    <Input
                      id="annual_income"
                      type="number"
                      placeholder="Ex: 25000"
                      value={formData.annual_income}
                      onChange={(e) => updateFormData('annual_income', e.target.value)}
                      className="rounded-xl border-stone-200 focus:border-green-700"
                      required
                      data-testid="income-input"
                    />
                    <p className="text-xs text-stone-500 mt-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      Vous le trouverez sur votre avis d'imposition
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="occupants" className="text-base mb-2 flex items-center gap-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      <Users className="w-4 h-4 text-green-700" />
                      Nombre d'occupants *
                    </Label>
                    <Select value={formData.occupants} onValueChange={(val) => updateFormData('occupants', val)}>
                      <SelectTrigger className="rounded-xl border-stone-200" data-testid="occupants-select">
                        <SelectValue placeholder="Nombre de personnes" />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                          <SelectItem key={num} value={num.toString()} data-testid={`occupants-${num}`}>{num} {num === 1 ? 'personne' : 'personnes'}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Eligibility Status Banner */}
                {isEligible !== null && (
                  <div className={`p-6 rounded-2xl ${isEligible ? 'bg-green-50 border-2 border-green-700' : 'bg-amber-50 border-2 border-amber-600'}`}>
                    <div className="flex items-start gap-4">
                      {isEligible ? (
                        <CheckCircle className="w-8 h-8 text-green-700 flex-shrink-0 mt-1" />
                      ) : (
                        <AlertCircle className="w-8 h-8 text-amber-600 flex-shrink-0 mt-1" />
                      )}
                      <div>
                        <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: isEligible ? '#166534' : '#D97706' }}>
                          {isEligible ? 'Félicitations ! Vous êtes éligible' : 'Éligibilité partielle'}
                        </h3>
                        <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', color: isEligible ? '#166534' : '#92400E' }}>
                          {isEligible 
                            ? 'Vous pouvez bénéficier de l\'isolation à 1€. Complétez vos coordonnées pour être recontacté sous 48h.'
                            : 'Vous pourriez être éligible à des aides partielles. Nos conseillers étudieront votre dossier pour vous proposer la meilleure solution.'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                    Vos Coordonnées
                  </h2>
                  <p className="text-stone-600" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    Pour vous recontacter avec les détails de votre offre
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="first_name" className="text-base mb-2 flex items-center gap-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                        <User className="w-4 h-4 text-green-700" />
                        Prénom *
                      </Label>
                      <Input
                        id="first_name"
                        type="text"
                        placeholder="Jean"
                        value={formData.first_name}
                        onChange={(e) => updateFormData('first_name', e.target.value)}
                        className="rounded-xl border-stone-200 focus:border-green-700"
                        required
                        data-testid="first-name-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="last_name" className="text-base mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                        Nom *
                      </Label>
                      <Input
                        id="last_name"
                        type="text"
                        placeholder="Dupont"
                        value={formData.last_name}
                        onChange={(e) => updateFormData('last_name', e.target.value)}
                        className="rounded-xl border-stone-200 focus:border-green-700"
                        required
                        data-testid="last-name-input"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-base mb-2 flex items-center gap-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      <Mail className="w-4 h-4 text-green-700" />
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="jean.dupont@example.com"
                      value={formData.email}
                      onChange={(e) => updateFormData('email', e.target.value)}
                      className="rounded-xl border-stone-200 focus:border-green-700"
                      required
                      data-testid="email-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-base mb-2 flex items-center gap-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      <Phone className="w-4 h-4 text-green-700" />
                      Téléphone *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="06 12 34 56 78"
                      value={formData.phone}
                      onChange={(e) => updateFormData('phone', e.target.value)}
                      className="rounded-xl border-stone-200 focus:border-green-700"
                      required
                      data-testid="phone-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="postal_code" className="text-base mb-2 flex items-center gap-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                      <MapPin className="w-4 h-4 text-green-700" />
                      Code postal *
                    </Label>
                    <Input
                      id="postal_code"
                      type="text"
                      placeholder="75001"
                      value={formData.postal_code}
                      onChange={(e) => updateFormData('postal_code', e.target.value)}
                      className="rounded-xl border-stone-200 focus:border-green-700"
                      required
                      data-testid="postal-code-input"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 5 && result && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center ${
                  result.is_eligible ? 'bg-green-100' : 'bg-amber-100'
                }`}>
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
                  <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }} data-testid="result-title">
                    {result.is_eligible ? 'Demande envoyée !' : 'Demande reçue'}
                  </h2>
                  <p className="text-stone-600 text-lg" style={{ fontFamily: 'DM Sans, sans-serif' }} data-testid="result-message">
                    {result.is_eligible
                      ? 'Vous êtes éligible à notre offre d\'isolation à 1€. Un conseiller va vous contacter sous 48h pour organiser une visite technique gratuite.'
                      : 'Selon vos revenus, vous pourriez être éligible à des aides partielles. Un conseiller va étudier votre dossier et vous proposer la meilleure solution adaptée à votre situation.'}
                  </p>
                </div>

                <div className="bg-stone-50 rounded-xl p-6 text-left">
                  <h3 className="font-semibold mb-3" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
                    Prochaines étapes :
                  </h3>
                  <ul className="space-y-2 text-stone-600" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    <li className="flex items-start gap-2">
                      <span className="text-green-700 font-bold">1.</span>
                      <span>Un conseiller vous contactera sous 48h</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-700 font-bold">2.</span>
                      <span>Visite technique gratuite de votre logement</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-700 font-bold">3.</span>
                      <span>Devis personnalisé et choix des matériaux</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-700 font-bold">4.</span>
                      <span>Installation par des artisans RGE certifiés</span>
                    </li>
                  </ul>
                </div>

                <Button
                  onClick={onClose}
                  className="w-full bg-green-700 hover:bg-green-800 text-white rounded-full px-8 py-6 text-lg font-medium shadow-lg"
                  data-testid="close-result-button"
                >
                  Fermer
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation buttons */}
          {step <= 4 && (
            <div className="flex gap-4 mt-8">
              {step > 1 && (
                <Button
                  onClick={prevStep}
                  variant="outline"
                  className="flex-1 rounded-full px-6 py-6"
                  data-testid="prev-step-button"
                >
                  Retour
                </Button>
              )}
              {step < 4 ? (
                <Button
                  onClick={nextStep}
                  disabled={!canProceed()}
                  className="flex-1 bg-green-700 hover:bg-green-800 text-white rounded-full px-6 py-6"
                  data-testid="next-step-button"
                >
                  Continuer
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={!canProceed() || loading}
                  className="flex-1 bg-green-700 hover:bg-green-800 text-white rounded-full px-6 py-6"
                  data-testid="submit-form-button"
                >
                  {loading ? 'Envoi en cours...' : 'Envoyer ma demande'}
                </Button>
              )}
            </div>
          )}

          {/* Close button */}
          {step <= 4 && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 transition-colors"
              data-testid="close-form-button"
            >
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
