import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Circle, Square, Heart, Aperture } from 'lucide-react';
import { useGift } from '../../context/GiftContext';
import { ProgressBar } from '../../components/ProgressBar';
import { Button } from '../../components/Button';

const colors = [
  { id: 'rose', name: 'Rose', hex: '#F4A7C3' },
  { id: 'lavande', name: 'Lavande', hex: '#B19CD9' },
  { id: 'vert', name: 'Vert menthe', hex: '#A8E6CF' },
  { id: 'jaune', name: 'Jaune doux', hex: '#FDE68A' },
  { id: 'blanc', name: 'Blanc naturel', hex: '#FFFFFF' },
  { id: 'peche', name: 'Pêche', hex: '#FFB6A3' },
];

const shapes = [
  { id: 'rond', name: 'Rond', icon: Circle },
  { id: 'carre', name: 'Carré', icon: Square },
  { id: 'coeur', name: 'Cœur', icon: Heart },
  { id: 'ovale', name: 'Ovale', icon: Aperture },
];

export function SoapAppearance() {
  const navigate = useNavigate();
  const { giftConfig, updateSoap } = useGift();
  const [selectedColor, setSelectedColor] = useState(giftConfig.soap.color);
  const [selectedShape, setSelectedShape] = useState(giftConfig.soap.shape);
  const [showError, setShowError] = useState(false);

  const handleColorSelect = (id: string) => {
    setSelectedColor(id);
    setShowError(false);
    if (navigator.vibrate) navigator.vibrate(10);
  };

  const handleShapeSelect = (id: string) => {
    setSelectedShape(id);
    setShowError(false);
    if (navigator.vibrate) navigator.vibrate(10);
  };

  const handleNext = () => {
    if (selectedColor && selectedShape) {
      updateSoap('color', selectedColor);
      updateSoap('shape', selectedShape);
      navigate('/soap/engraving');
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
            onClick={() => navigate('/soap/scent')}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Retour"
          >
            <ArrowLeft className="w-6 h-6 text-[#2D2D2D]" />
          </button>
          <h1 className="text-xl text-[#2D2D2D]">Couleur & Forme</h1>
        </div>
        <ProgressBar current={3} total={4} type="soap" />
      </div>

      {/* Content */}
      <div className="px-6 py-6 pb-24">
        {/* Couleur */}
        <div className="mb-8">
          <h2 className="text-lg text-[#2D2D2D] mb-4">Couleur</h2>
          <div className="grid grid-cols-3 gap-4" role="group" aria-label="Couleurs">
            {colors.map((color) => {
              const isSelected = selectedColor === color.id;
              return (
                <button
                  key={color.id}
                  onClick={() => handleColorSelect(color.id)}
                  aria-pressed={isSelected}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all min-h-[44px] min-w-[44px] ${
                    isSelected
                      ? 'bg-[#FDE68A] border-2 border-[#E8559A]'
                      : 'bg-white border-2 border-transparent'
                  }`}
                  aria-label={color.name}
                >
                  <div
                    className="w-12 h-12 rounded-full shadow-md border-2 border-white"
                    style={{ backgroundColor: color.hex }}
                    aria-hidden="true"
                  />
                  <span className="text-xs text-center text-[#2D2D2D]">
                    {color.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Forme */}
        <div>
          <h2 className="text-lg text-[#2D2D2D] mb-4">Forme</h2>
          <div className="grid grid-cols-2 gap-4" role="group" aria-label="Formes">
            {shapes.map((shape) => {
              const isSelected = selectedShape === shape.id;
              const Icon = shape.icon;

              return (
                <button
                  key={shape.id}
                  onClick={() => handleShapeSelect(shape.id)}
                  aria-pressed={isSelected}
                  className={`p-4 rounded-2xl transition-all min-h-[44px] ${
                    isSelected
                      ? 'bg-[#FDE68A] border-2 border-[#E8559A] shadow-md'
                      : 'bg-white border-2 border-transparent hover:border-[#F4A7C3]'
                  }`}
                  aria-label={shape.name}
                >
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                        isSelected ? 'bg-white' : 'bg-[#F4A7C3]/20'
                      }`}
                    >
                      <Icon
                        className={`w-8 h-8 ${
                          isSelected ? 'text-[#E8559A]' : 'text-[#F4A7C3]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="text-sm text-[#2D2D2D]">{shape.name}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white px-6 py-4 shadow-lg max-w-[390px] mx-auto border-t border-gray-100">
        {showError && (
          <p className="text-[#E8559A] text-sm text-center mb-2" aria-live="polite">
            Veuillez sélectionner une option de couleur et de forme pour continuer
          </p>
        )}
        <Button
          onClick={handleNext}
          aria-disabled={!selectedColor || !selectedShape}
          className="w-full"
        >
          Continuer
        </Button>
      </div>
    </div>
  );
}
