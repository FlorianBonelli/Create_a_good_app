import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Circle, Sparkles, Flower2, Star, Square } from 'lucide-react';
import { useGift } from '../../context/GiftContext';
import { ProgressBar } from '../../components/ProgressBar';
import { Button } from '../../components/Button';

const rings = [
  {
    id: 'simple',
    name: 'Anneau simple',
    material: 'Plaqué or rosé',
    icon: Circle,
    badge: null,
  },
  {
    id: 'torsade',
    name: 'Anneau torsadé',
    material: 'Plaqué or',
    icon: Sparkles,
    badge: 'Coup de cœur',
  },
  {
    id: 'fleur',
    name: 'Bague fleur',
    material: 'Argent sterling',
    icon: Flower2,
    badge: null,
  },
  {
    id: 'etoile',
    name: 'Bague étoile',
    material: 'Plaqué or',
    icon: Star,
    badge: 'Nouveau',
  },
  {
    id: 'chevaliere',
    name: 'Chevalière fine',
    material: 'Plaqué or rosé',
    icon: Square,
    badge: null,
  },
];

export function RingModel() {
  const navigate = useNavigate();
  const { giftConfig, updateRing } = useGift();
  const [selected, setSelected] = useState(giftConfig.ring.model);
  const [showError, setShowError] = useState(false);

  const handleSelect = (id: string) => {
    setSelected(id);
    setShowError(false);
    if (navigator.vibrate) navigator.vibrate(10);
  };

  const handleNext = () => {
    if (selected) {
      updateRing('model', selected);
      navigate('/ring/engraving');
    } else {
      setShowError(true);
    }
  };

  return (
    <div id="main-content" className="min-h-screen bg-[#FFF9F0] pb-8 max-w-[390px] mx-auto">
      {/* Header */}
      <div className="bg-white px-6 pt-6 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate('/soap/engraving')}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Retour"
          >
            <ArrowLeft className="w-6 h-6 text-[#2D2D2D]" />
          </button>
          <h1 className="text-xl text-[#2D2D2D]">Choix de la bague</h1>
        </div>
        <ProgressBar current={1} total={2} type="ring" />
      </div>

      {/* Content */}
      <div className="px-6 py-6 pb-24">
        <div className="bg-gradient-to-r from-[#F59E0B]/20 to-[#FDE68A]/20 rounded-2xl p-4 mb-6">
          <p className="text-[#2D2D2D]/80 text-center">
            ✨ La bague sera cachée à l'intérieur du savon
          </p>
        </div>

        <div className="space-y-4">
          {rings.map((ring) => {
            const isSelected = selected === ring.id;
            const Icon = ring.icon;

            return (
              <button
                key={ring.id}
                onClick={() => handleSelect(ring.id)}
                aria-pressed={isSelected}
                aria-describedby={`desc-${ring.id}`}
                className={`w-full text-left p-4 rounded-2xl transition-all min-h-[44px] relative ${
                  isSelected
                    ? 'bg-white border-2 border-[#F59E0B] shadow-lg'
                    : 'bg-white border-2 border-transparent hover:border-[#F59E0B]/50 shadow-sm'
                }`}
              >
                {ring.badge && (
                  <div className="absolute -top-2 -right-2 bg-[#E8559A] text-white text-xs px-3 py-1 rounded-full">
                    {ring.badge}
                  </div>
                )}
                
                <div className="flex items-start gap-4">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 ${
                      isSelected ? 'bg-gradient-to-br from-[#F59E0B] to-[#D97706]' : 'bg-[#F59E0B]/20'
                    }`}
                  >
                    <Icon
                      className={`w-8 h-8 ${
                        isSelected ? 'text-white' : 'text-[#F59E0B]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#2D2D2D] mb-1">{ring.name}</h3>
                    <p id={`desc-${ring.id}`} className="text-sm text-[#F59E0B]">
                      {ring.material}
                    </p>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 bg-[#F59E0B] rounded-full flex items-center justify-center flex-shrink-0" aria-hidden="true">
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white px-6 py-4 shadow-lg max-w-[390px] mx-auto border-t border-gray-100">
        {showError && (
          <p className="text-[#F59E0B] text-sm text-center mb-2" aria-live="polite">
            Veuillez sélectionner une option pour continuer
          </p>
        )}
        <Button
          onClick={handleNext}
          aria-disabled={!selected}
          className="w-full bg-[#F59E0B] hover:bg-[#D97706] active:bg-[#B45309]"
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}
