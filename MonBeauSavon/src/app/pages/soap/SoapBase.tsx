import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Droplet, Leaf, Milk, Sparkles } from 'lucide-react';
import { useGift } from '../../context/GiftContext';
import { ProgressBar } from '../../components/ProgressBar';
import { Button } from '../../components/Button';

const bases = [
  {
    id: 'karite',
    name: 'Karité',
    description: 'Nourrissant et réparateur, idéal pour les peaux sèches',
    icon: Droplet,
  },
  {
    id: 'aloe',
    name: 'Aloe Vera',
    description: 'Apaisant et hydratant, parfait pour les peaux sensibles',
    icon: Leaf,
  },
  {
    id: 'olive',
    name: "Huile d'Olive",
    description: 'Doux et protecteur, convient à tous les types de peau',
    icon: Sparkles,
  },
  {
    id: 'chevre',
    name: 'Lait de chèvre',
    description: 'Onctueux et nourrissant, riche en vitamines',
    icon: Milk,
  },
];

export function SoapBase() {
  const navigate = useNavigate();
  const { giftConfig, updateSoap } = useGift();
  const [selected, setSelected] = useState(giftConfig.soap.base);
  const [showError, setShowError] = useState(false);

  const handleSelect = (id: string) => {
    setSelected(id);
    setShowError(false);
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
  };

  const handleNext = () => {
    if (selected) {
      updateSoap('base', selected);
      navigate('/soap/scent');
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
            onClick={() => navigate('/home')}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Retour"
          >
            <ArrowLeft className="w-6 h-6 text-[#2D2D2D]" />
          </button>
          <h1 className="text-xl text-[#2D2D2D]">Base du savon</h1>
        </div>
        <ProgressBar current={1} total={4} type="soap" />
      </div>

      {/* Content */}
      <div className="px-6 py-6 pb-24">
        <p className="text-[#2D2D2D]/70 mb-6">
          Choisis la base de ton savon artisanal
        </p>

        <div className="space-y-4">
          {bases.map((base) => {
            const isSelected = selected === base.id;
            const Icon = base.icon;

            return (
              <button
                key={base.id}
                onClick={() => handleSelect(base.id)}
                aria-pressed={isSelected}
                aria-describedby={`desc-${base.id}`}
                className={`w-full text-left p-4 rounded-2xl transition-all min-h-[44px] ${
                  isSelected
                    ? 'bg-[#FDE68A] border-2 border-[#E8559A] shadow-md'
                    : 'bg-white border-2 border-transparent hover:border-[#F4A7C3]'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                      isSelected ? 'bg-white' : 'bg-[#F4A7C3]/20'
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        isSelected ? 'text-[#E8559A]' : 'text-[#F4A7C3]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#2D2D2D] mb-1">{base.name}</h3>
                    <p id={`desc-${base.id}`} className="text-sm text-[#2D2D2D]/60">
                      {base.description}
                    </p>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 bg-[#E8559A] rounded-full flex items-center justify-center flex-shrink-0" aria-hidden="true">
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
          <p className="text-[#E8559A] text-sm text-center mb-2" aria-live="polite">
            Veuillez sélectionner une option pour continuer
          </p>
        )}
        <Button
          onClick={handleNext}
          aria-disabled={!selected}
          className="w-full"
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}