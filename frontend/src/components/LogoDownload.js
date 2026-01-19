import React from 'react';
import { Download } from 'lucide-react';
import { Button } from './ui/button';
import { Logo } from './Logo';

export const LogoDownload = () => {
  const downloadSVG = () => {
    const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="600" height="280" viewBox="0 0 600 280" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Sun with rays -->
    <circle cx="190" cy="70" r="40" fill="#FDB022" opacity="0.9" />
    <circle cx="190" cy="70" r="25" fill="#FBBF24" />
    
    <!-- Sun rays -->
    <line x1="190" y1="20" x2="190" y2="5" stroke="#FDB022" stroke-width="12" stroke-linecap="round" />
    <line x1="230" y1="45" x2="245" y2="30" stroke="#FDB022" stroke-width="12" stroke-linecap="round" />
    <line x1="250" y1="70" x2="265" y2="70" stroke="#FDB022" stroke-width="12" stroke-linecap="round" />
    <line x1="230" y1="95" x2="245" y2="110" stroke="#FDB022" stroke-width="12" stroke-linecap="round" />
    <line x1="150" y1="45" x2="135" y2="30" stroke="#FDB022" stroke-width="12" stroke-linecap="round" />
    <line x1="130" y1="70" x2="115" y2="70" stroke="#FDB022" stroke-width="12" stroke-linecap="round" />
    
    <!-- Solar panel -->
    <rect x="40" y="120" width="160" height="140" rx="10" fill="#1E40AF" stroke="#1E3A8A" stroke-width="10" />
    <line x1="120" y1="120" x2="120" y2="260" stroke="#1E3A8A" stroke-width="7" />
    <line x1="40" y1="170" x2="200" y2="170" stroke="#1E3A8A" stroke-width="7" />
    <line x1="40" y1="215" x2="200" y2="215" stroke="#1E3A8A" stroke-width="7" />
    <rect x="50" y="130" width="60" height="30" fill="#3B82F6" opacity="0.6" rx="5" />
    <rect x="130" y="130" width="60" height="30" fill="#3B82F6" opacity="0.6" rx="5" />
    
    <!-- Energy scale -->
    <g transform="translate(190, 140)">
        <rect x="0" y="0" width="70" height="17" fill="#10B981" rx="2" />
        <text x="10" y="12" font-size="12" fill="white" font-weight="bold">A</text>
        <rect x="0" y="20" width="70" height="17" fill="#84CC16" rx="2" />
        <text x="10" y="32" font-size="12" fill="white" font-weight="bold">B</text>
        <rect x="0" y="40" width="70" height="17" fill="#EAB308" rx="2" />
        <text x="10" y="52" font-size="12" fill="white" font-weight="bold">C</text>
        <rect x="0" y="60" width="70" height="17" fill="#F59E0B" rx="2" />
        <text x="10" y="72" font-size="12" fill="white" font-weight="bold">D</text>
        <rect x="0" y="80" width="70" height="17" fill="#F97316" rx="2" />
        <text x="10" y="92" font-size="12" fill="white" font-weight="bold">E</text>
        <rect x="0" y="100" width="70" height="17" fill="#EF4444" rx="2" />
        <text x="10" y="112" font-size="12" fill="white" font-weight="bold">F</text>
    </g>
    
    <!-- Text -->
    <text x="300" y="120" font-size="48" font-weight="bold" fill="#1E40AF" font-family="Arial, sans-serif">ECO</text>
    <text x="300" y="175" font-size="48" font-weight="bold" fill="#1E40AF" font-family="Arial, sans-serif">ENERGY</text>
    <text x="300" y="230" font-size="48" font-weight="bold" fill="#1E40AF" font-family="Arial, sans-serif">SYSTEM</text>
</svg>`;
    
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const link = document.createElement('a');
    link.download = 'eco-energy-system-logo.svg';
    link.href = URL.createObjectURL(blob);
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const downloadPNG = () => {
    // Créer un canvas pour convertir SVG en PNG haute résolution
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const scale = 4; // Haute résolution
    
    canvas.width = 600 * scale;
    canvas.height = 280 * scale;
    
    // Fond blanc
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Créer une image temporaire pour le rendu
    const svgString = `
    <svg width="600" height="280" viewBox="0 0 600 280" xmlns="http://www.w3.org/2000/svg">
      <circle cx="190" cy="70" r="40" fill="#FDB022" opacity="0.9" />
      <circle cx="190" cy="70" r="25" fill="#FBBF24" />
      <line x1="190" y1="20" x2="190" y2="5" stroke="#FDB022" stroke-width="12" stroke-linecap="round" />
      <line x1="230" y1="45" x2="245" y2="30" stroke="#FDB022" stroke-width="12" stroke-linecap="round" />
      <line x1="250" y1="70" x2="265" y2="70" stroke="#FDB022" stroke-width="12" stroke-linecap="round" />
      <line x1="230" y1="95" x2="245" y2="110" stroke="#FDB022" stroke-width="12" stroke-linecap="round" />
      <line x1="150" y1="45" x2="135" y2="30" stroke="#FDB022" stroke-width="12" stroke-linecap="round" />
      <line x1="130" y1="70" x2="115" y2="70" stroke="#FDB022" stroke-width="12" stroke-linecap="round" />
      <rect x="40" y="120" width="160" height="140" rx="10" fill="#1E40AF" stroke="#1E3A8A" stroke-width="10" />
      <line x1="120" y1="120" x2="120" y2="260" stroke="#1E3A8A" stroke-width="7" />
      <line x1="40" y1="170" x2="200" y2="170" stroke="#1E3A8A" stroke-width="7" />
      <line x1="40" y1="215" x2="200" y2="215" stroke="#1E3A8A" stroke-width="7" />
      <rect x="50" y="130" width="60" height="30" fill="#3B82F6" opacity="0.6" rx="5" />
      <rect x="130" y="130" width="60" height="30" fill="#3B82F6" opacity="0.6" rx="5" />
      <g transform="translate(190, 140)">
        <rect x="0" y="0" width="70" height="17" fill="#10B981" rx="2" />
        <text x="10" y="12" font-size="12" fill="white" font-weight="bold">A</text>
        <rect x="0" y="20" width="70" height="17" fill="#84CC16" rx="2" />
        <text x="10" y="32" font-size="12" fill="white" font-weight="bold">B</text>
        <rect x="0" y="40" width="70" height="17" fill="#EAB308" rx="2" />
        <text x="10" y="52" font-size="12" fill="white" font-weight="bold">C</text>
        <rect x="0" y="60" width="70" height="17" fill="#F59E0B" rx="2" />
        <text x="10" y="72" font-size="12" fill="white" font-weight="bold">D</text>
        <rect x="0" y="80" width="70" height="17" fill="#F97316" rx="2" />
        <text x="10" y="92" font-size="12" fill="white" font-weight="bold">E</text>
        <rect x="0" y="100" width="70" height="17" fill="#EF4444" rx="2" />
        <text x="10" y="112" font-size="12" fill="white" font-weight="bold">F</text>
      </g>
      <text x="300" y="120" font-size="48" font-weight="bold" fill="#1E40AF" font-family="Arial, sans-serif">ECO</text>
      <text x="300" y="175" font-size="48" font-weight="bold" fill="#1E40AF" font-family="Arial, sans-serif">ENERGY</text>
      <text x="300" y="230" font-size="48" font-weight="bold" fill="#1E40AF" font-family="Arial, sans-serif">SYSTEM</text>
    </svg>`;
    
    const img = new Image();
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    
    img.onload = () => {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        const link = document.createElement('a');
        link.download = 'eco-energy-system-logo-hq.png';
        link.href = URL.createObjectURL(blob);
        link.click();
        URL.revokeObjectURL(link.href);
      }, 'image/png', 1.0);
      URL.revokeObjectURL(url);
    };
    
    img.src = url;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-stone-100 to-stone-200 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-12">
          <h1 className="text-4xl font-bold text-center mb-4" style={{ fontFamily: 'Outfit, sans-serif', color: '#1C1917' }}>
            Téléchargez Votre Logo
          </h1>
          <p className="text-center text-stone-600 mb-12" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Logo Eco Energy System en haute qualité
          </p>

          {/* Logo Preview */}
          <div className="bg-stone-50 rounded-2xl p-12 mb-12 flex justify-center items-center">
            <div className="scale-150">
              <Logo />
            </div>
          </div>

          {/* Download Buttons */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Button
              onClick={downloadPNG}
              className="bg-green-700 hover:bg-green-800 text-white rounded-xl px-8 py-6 text-lg font-medium flex items-center justify-center gap-3"
            >
              <Download className="w-6 h-6" />
              Télécharger PNG (Haute Qualité)
            </Button>
            
            <Button
              onClick={downloadSVG}
              className="bg-blue-700 hover:bg-blue-800 text-white rounded-xl px-8 py-6 text-lg font-medium flex items-center justify-center gap-3"
            >
              <Download className="w-6 h-6" />
              Télécharger SVG (Vectoriel)
            </Button>
          </div>

          {/* Info */}
          <div className="grid md:grid-cols-2 gap-6 text-sm text-stone-600" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            <div className="bg-green-50 rounded-xl p-6 border border-green-200">
              <h3 className="font-bold text-green-900 mb-2">Format PNG</h3>
              <p>Image haute résolution (2400x1120px)</p>
              <p>Idéal pour : Web, réseaux sociaux, présentations</p>
            </div>
            
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <h3 className="font-bold text-blue-900 mb-2">Format SVG</h3>
              <p>Format vectoriel redimensionnable</p>
              <p>Idéal pour : Impression, grands formats, modification</p>
            </div>
          </div>

          {/* Back button */}
          <div className="text-center mt-12">
            <a href="/" className="text-green-700 hover:text-green-800 font-medium">
              ← Retour au site
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
