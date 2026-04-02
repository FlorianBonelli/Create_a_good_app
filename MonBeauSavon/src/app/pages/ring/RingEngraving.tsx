import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Type } from 'lucide-react';
import { useGift } from '../../context/GiftContext';
import { ProgressBar } from '../../components/ProgressBar';
import { Button } from '../../components/Button';

export function RingEngraving() {
  const navigate = useNavigate();
  const { giftConfig, updateRing } = useGift();
  const [engraving, setEngraving] = useState(giftConfig.ring.engraving);

  const maxLength = 15;

  const handleNext = () => {
    updateRing('engraving', engraving);
    navigate('/summary');
  };

  return (
    <div id="main-content" className="min-h-screen bg-[#FFF9F0] pb-8 max-w-[390px] mx-auto">
      {/* Header */}
      <div className="bg-white px-6 pt-6 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate('/ring/model')}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Retour"
          >
            <ArrowLeft className="w-6 h-6 text-[#2D2D2D]" />
          </button>
          <h1 className="text-xl text-[#2D2D2D]">Gravure de la bague</h1>
        </div>
        <ProgressBar current={2} total={2} type="ring" />
      </div>

      {/* Content */}
      <div className="px-6 py-6 pb-24">
        <p className="text-[#2D2D2D]/70 mb-6">
          Personnalise ta bague avec un prénom, une date ou un mot clé (optionnel)
        </p>

        {/* Input */}
        <div className="mb-6">
          <label htmlFor="ring-engraving-input" className="sr-only">Texte à graver sur la bague</label>
          <div className="relative">
            <Type className="absolute left-4 top-4 w-5 h-5 text-[#F59E0B]" aria-hidden="true" />
            <input
              id="ring-engraving-input"
              type="text"
              value={engraving}
              onChange={(e) => {
                if (e.target.value.length <= maxLength) {
                  setEngraving(e.target.value);
                  if (navigator.vibrate) navigator.vibrate(5);
                }
              }}
              placeholder="Ex: Sarah, 27.03.26, Love..."
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-[#F59E0B]/30 rounded-2xl text-[#2D2D2D] placeholder:text-[#2D2D2D]/40 focus:outline-none focus:border-[#F59E0B] transition-colors"
              maxLength={maxLength}
            />
          </div>
          <div className="flex justify-between mt-2 px-2" aria-hidden="true">
            <span className="text-xs text-[#2D2D2D]/50">
              Max {maxLength} caractères
            </span>
            <span className="text-xs text-[#2D2D2D]/50">
              {engraving.length}/{maxLength}
            </span>
          </div>
        </div>

        {/* Prévisualisation */}
        <div className="bg-gradient-to-br from-[#F59E0B]/20 to-[#FDE68A]/20 rounded-3xl p-8">
          <div className="text-center mb-4">
            <span className="text-xs text-[#2D2D2D]/60">Prévisualisation</span>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-[#F59E0B] to-[#D97706] rounded-full flex items-center justify-center shadow-md border-4 border-white">
              {engraving ? (
                <div className="text-white text-center font-serif italic">
                  {engraving}
                </div>
              ) : (
                <Type className="w-12 h-12 text-white/40" />
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 bg-[#F59E0B]/10 rounded-2xl p-4">
          <p className="text-sm text-[#2D2D2D]/70 text-center">
            💍 La gravure sera délicatement inscrite sur l'intérieur de la bague
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white px-6 py-4 shadow-lg max-w-[390px] mx-auto">
        <Button onClick={handleNext} className="w-full bg-[#F59E0B] hover:bg-[#D97706] active:bg-[#B45309]">
          Voir mon coffret →
        </Button>
      </div>
    </div>
  );
}
