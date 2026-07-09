import React, { useState, useEffect } from 'react';
import { X, Upload, Image } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';

const API = process.env.REACT_APP_BACKEND_URL;

export const AddReviewModal = ({ onClose, onSubmitted }) => {
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    review: '',
    rating: 5
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const onKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setErrorMsg('Image trop volumineuse (max 10MB)');
        return;
      }
      setErrorMsg('');
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    setImageFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setErrorMsg('');

    try {
      const payload = new FormData();
      payload.append('name', formData.name);
      payload.append('city', formData.city);
      payload.append('review', formData.review);
      payload.append('rating', String(formData.rating));
      if (imageFile) {
        payload.append('image', imageFile);
      }

      const res = await fetch(`${API}/api/reviews`, {
        method: 'POST',
        body: payload,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || 'Erreur lors de l\'envoi de l\'avis');
      }

      alert("Merci pour votre avis ! Il est affiché dès maintenant et sera vérifié par notre équipe.");
      if (onSubmitted) onSubmitted();
      onClose();
    } catch (err) {
      setErrorMsg(err.message || 'Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 relative max-h-[90vh] overflow-y-auto">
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

          {/* Image Upload Section */}
          <div>
            <Label style={{ fontFamily: 'DM Sans, sans-serif' }}>Photo de vos travaux (optionnel)</Label>
            <div className="mt-2">
              {imagePreview ? (
                <div className="relative">
                  <img 
                    src={imagePreview} 
                    alt="Aperçu" 
                    className="w-full h-40 object-cover rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-stone-300 rounded-xl cursor-pointer hover:border-green-700 hover:bg-green-50/50 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 text-stone-400 mb-2" />
                    <p className="text-sm text-stone-500">
                      <span className="text-green-700 font-medium">Cliquez pour ajouter</span> une photo
                    </p>
                    <p className="text-xs text-stone-400 mt-1">PNG, JPG jusqu'à 10MB</p>
                  </div>
                  <input 
                    type="file" 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleImageChange}
                    data-testid="review-image-input"
                  />
                </label>
              )}
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="flex-1 rounded-full"
              data-testid="review-cancel-btn"
              disabled={submitting}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-green-700 hover:bg-green-800 text-white rounded-full"
              data-testid="review-submit-btn"
              disabled={submitting}
            >
              {submitting ? 'Envoi...' : 'Envoyer'}
            </Button>
          </div>

          {errorMsg && (
            <p className="text-sm text-red-600 mt-2 text-center" data-testid="review-error-msg">
              {errorMsg}
            </p>
          )}
        </form>

        <p className="text-xs text-stone-500 mt-4 text-center" style={{ fontFamily: 'DM Sans, sans-serif' }} data-testid="review-disclaimer">
          Votre avis sera affiché immédiatement, puis vérifié par notre équipe afin de confirmer que vous êtes bien client d'Eco Energy System.
        </p>
      </div>
    </div>
  );
};
