import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';

export const AddReviewModal = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    review: '',
    rating: 5
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici vous pouvez ajouter la logique pour envoyer l'avis à votre backend
    alert('Merci pour votre avis ! Il sera publié après vérification par notre équipe.');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
          Partagez votre expérience
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name" style={{ fontFamily: 'DM Sans, sans-serif' }}>Nom *</Label>
            <Input
              id="name"
              type="text"
              placeholder="Jean D."
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="rounded-xl"
            />
          </div>

          <div>
            <Label htmlFor="city" style={{ fontFamily: 'DM Sans, sans-serif' }}>Ville *</Label>
            <Input
              id="city"
              type="text"
              placeholder="Paris"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              required
              className="rounded-xl"
            />
          </div>

          <div>
            <Label htmlFor="rating" style={{ fontFamily: 'DM Sans, sans-serif' }}>Note *</Label>
            <div className="flex gap-2 mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData({ ...formData, rating: star })}
                  className="focus:outline-none"
                >
                  <svg
                    className={`w-8 h-8 ${star <= formData.rating ? 'text-amber-500' : 'text-stone-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="review" style={{ fontFamily: 'DM Sans, sans-serif' }}>Votre avis *</Label>
            <Textarea
              id="review"
              placeholder="Partagez votre expérience avec Eco Energy System..."
              value={formData.review}
              onChange={(e) => setFormData({ ...formData, review: e.target.value })}
              required
              className="rounded-xl min-h-[100px]"
            />
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="flex-1 rounded-full"
            >
              Annuler
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-green-700 hover:bg-green-800 text-white rounded-full"
            >
              Envoyer
            </Button>
          </div>
        </form>

        <p className="text-xs text-stone-500 mt-4 text-center" style={{ fontFamily: 'DM Sans, sans-serif' }}>
          Votre avis sera publié après vérification par notre équipe
        </p>
      </div>
    </div>
  );
};
