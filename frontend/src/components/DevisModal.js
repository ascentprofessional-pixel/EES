import React, { useState } from 'react';
import { X, Phone, Mail, MapPin, User, Home } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const DevisModal = ({ onClose }) => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    postal_code: '',
    city: '',
    isolation_type: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Concaténer l'adresse complète pour le backend
      const fullAddress = [formData.address, formData.postal_code, formData.city]
        .filter(Boolean)
        .join(', ');
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: fullAddress,
        isolation_type: formData.isolation_type,
      };
      await axios.post(`${API}/contact`, payload);
      setSubmitted(true);
    } catch (error) {
      console.error('Erreur:', error);
      alert('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl w-full max-w-md p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>Demande envoyée !</h2>
          <p className="text-stone-600 mb-6">Notre équipe va vous contacter rapidement pour établir votre devis personnalisé gratuit.</p>
          <Button onClick={onClose} className="bg-green-700 hover:bg-green-800 text-white rounded-full px-8 py-3">
            Fermer
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md p-8 relative max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-stone-400 hover:text-stone-600">
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
          Demander mon devis
        </h2>
        <p className="text-stone-600 mb-6" style={{ fontFamily: 'DM Sans, sans-serif' }}>
          Devis personnalisé, gratuit et sans engagement
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name" className="flex items-center gap-2 mb-2">
              <User className="w-4 h-4 text-green-700" />
              Nom complet *
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="Jean Dupont"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="rounded-xl"
            />
          </div>

          <div>
            <Label htmlFor="email" className="flex items-center gap-2 mb-2">
              <Mail className="w-4 h-4 text-green-700" />
              Email *
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="jean.dupont@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="rounded-xl"
            />
          </div>

          <div>
            <Label htmlFor="phone" className="flex items-center gap-2 mb-2">
              <Phone className="w-4 h-4 text-green-700" />
              Téléphone *
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="06 12 34 56 78"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              className="rounded-xl"
            />
          </div>

          <div>
            <Label htmlFor="address" className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-green-700" />
              Adresse *
            </Label>
            <Input
              id="address"
              type="text"
              placeholder="12 rue des Lilas"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
              className="rounded-xl"
              data-testid="devis-address-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="postal_code" className="mb-2 block">
                Code postal *
              </Label>
              <Input
                id="postal_code"
                type="text"
                inputMode="numeric"
                pattern="[0-9]{5}"
                maxLength={5}
                placeholder="69001"
                value={formData.postal_code}
                onChange={(e) => setFormData({ ...formData, postal_code: e.target.value.replace(/\D/g, '') })}
                required
                className="rounded-xl"
                data-testid="devis-postal-code-input"
              />
            </div>
            <div>
              <Label htmlFor="city" className="mb-2 block">
                Ville *
              </Label>
              <Input
                id="city"
                type="text"
                placeholder="Lyon"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                required
                className="rounded-xl"
                data-testid="devis-city-input"
              />
            </div>
          </div>

          <div>
            <Label className="flex items-center gap-2 mb-3">
              <Home className="w-4 h-4 text-green-700" />
              Type d'isolation souhaité (optionnel)
            </Label>
            <RadioGroup 
              value={formData.isolation_type} 
              onValueChange={(val) => setFormData({ ...formData, isolation_type: val })}
              className="space-y-3"
            >
              <div className="flex items-start space-x-3 p-4 rounded-xl border border-stone-200 hover:border-green-700/50 transition-colors">
                <RadioGroupItem value="deroule" id="deroule" className="mt-1" />
                <Label htmlFor="deroule" className="flex-1 cursor-pointer">
                  <span className="font-semibold text-stone-900">Isolation par Déroulé</span>
                  <p className="text-xs text-green-700 mt-1">URSA SOUFL'R ROLL 280 • ACERMI 03/058/087</p>
                </Label>
              </div>
              <div className="flex items-start space-x-3 p-4 rounded-xl border border-stone-200 hover:border-green-700/50 transition-colors">
                <RadioGroupItem value="soufflage" id="soufflage" className="mt-1" />
                <Label htmlFor="soufflage" className="flex-1 cursor-pointer">
                  <span className="font-semibold text-stone-900">Isolation par Soufflage</span>
                  <p className="text-xs text-green-700 mt-1">URSA SOUFL'R 47 • ACERMI 14/D/58/950</p>
                </Label>
              </div>
              <div className="flex items-start space-x-3 p-4 rounded-xl border border-stone-200 hover:border-green-700/50 transition-colors">
                <RadioGroupItem value="indecis" id="indecis" className="mt-1" />
                <Label htmlFor="indecis" className="flex-1 cursor-pointer">
                  <span className="font-semibold text-stone-900">Je ne sais pas encore</span>
                  <p className="text-xs text-stone-500 mt-1">Un conseiller vous guidera</p>
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 hover:bg-green-800 text-white rounded-full px-8 py-6 text-lg font-medium"
          >
            {loading ? 'Envoi...' : 'Envoyer ma demande'}
          </Button>
        </form>

        <p className="text-xs text-stone-500 text-center mt-4">
          Notre équipe vous répond rapidement. Devis personnalisé, gratuit et sans engagement.
        </p>
      </div>
    </div>
  );
};