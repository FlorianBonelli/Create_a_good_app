import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Type } from 'lucide-react';
import { useGift } from '../../context/GiftContext';
import { ProgressBar } from '../../components/ProgressBar';
import { Button } from '../../components/Button';

export function SoapEngraving() {
  const navigate = useNavigate();
  const { giftConfig, updateSoap } = useGift();
  const [engraving, setEngraving] = useState(giftConfig.soap.engraving);

  const maxLength = 20;

  const handleNext = () => {
    updateSoap('engraving', engraving);
    navigate('/transition');
  };

  return (
    <div id="main-content" className="min-h-screen bg-[#FFF9F0] pb-8 max-w-[390px] mx-auto">
      {/* Header */}
      <div className="bg-white px-6 pt-6 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate('/soap/appearance')}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Retour"
          >
            <ArrowLeft className="w-6 h-6 text-[#2D2D2D]" />
          </button>
          <h1 className="text-xl text-[#2D2D2D]">Gravure sur le savon</h1>
        </div>
        <ProgressBar current={4} total={4} type="soap" />
      </div>

      {/* Content */}
      <div className="px-6 py-6 pb-24">
        <p className="text-[#2D2D2D]/70 mb-6">
          Ajoute un message personnel (optionnel)
        </p>

        {/* Input */}
        <div className="mb-6">
          <label htmlFor="soap-engraving-input" className="sr-only">Texte à graver sur le savon</label>
          <div className="relative">
            <Type className="absolute left-4 top-4 w-5 h-5 text-[#F4A7C3]" aria-hidden="true" />
            <input
              id="soap-engraving-input"
              type="text"
              value={engraving}
              onChange={(e) => {
                if (e.target.value.length <= maxLength) {
                  setEngraving(e.target.value);
                  if (navigator.vibrate) navigator.vibrate(5);
                }
              }}
              placeholder="Ex: Avec amour, Pour toi..."
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-[#F4A7C3]/30 rounded-2xl text-[#2D2D2D] placeholder:text-[#2D2D2D]/40 focus:outline-none focus:border-[#E8559A] transition-colors"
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
        <div className="bg-gradient-to-br from-[#F4A7C3]/20 to-[#FDE68A]/20 rounded-3xl p-8">
          <div className="text-center mb-4">
            <span className="text-xs text-[#2D2D2D]/60">Prévisualisation</span>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-[#F4A7C3] to-[#E8559A] rounded-3xl flex items-center justify-center shadow-md">
              {engraving ? (
                <div className="text-white text-center text-sm px-4">
                  {engraving}
                </div>
              ) : (
                <Type className="w-12 h-12 text-white/40" />
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 bg-[#FDE68A]/30 rounded-2xl p-4">
          <p className="text-sm text-[#2D2D2D]/70 text-center">
            💡 Le texte sera gravé délicatement sur votre savon artisanal
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white px-6 py-4 shadow-lg max-w-[390px] mx-auto">
        <Button onClick={handleNext} className="w-full">
          Passer à la bague →
        </Button>
      </div>
    </div>
  );
}
