import { useNavigate } from 'react-router';
import { ArrowLeft, Sparkles, Gift, ShoppingCart } from 'lucide-react';
import { useGift } from '../context/GiftContext';
import { Button } from '../components/Button';

// Données de référence pour afficher les noms complets
const baseNames: Record<string, string> = {
  karite: 'Karité',
  aloe: 'Aloe Vera',
  olive: "Huile d'Olive",
  chevre: 'Lait de chèvre',
};

const scentNames: Record<string, string> = {
  lavande: 'Lavande',
  rose: 'Rose',
  vanille: 'Vanille',
  agrumes: 'Agrumes',
  sans: 'Sans parfum',
};

const colorNames: Record<string, string> = {
  rose: 'Rose',
  lavande: 'Lavande',
  vert: 'Vert menthe',
  jaune: 'Jaune doux',
  blanc: 'Blanc naturel',
  peche: 'Pêche',
};

const shapeNames: Record<string, string> = {
  rond: 'Rond',
  carre: 'Carré',
  coeur: 'Cœur',
  ovale: 'Ovale',
};

const ringNames: Record<string, string> = {
  simple: 'Anneau simple',
  torsade: 'Anneau torsadé',
  fleur: 'Bague fleur',
  etoile: 'Bague étoile',
  chevaliere: 'Chevalière fine',
};

export function Summary() {
  const navigate = useNavigate();
  const { giftConfig } = useGift();

  const price = 49.90;

  return (
    <div className="min-h-screen bg-[#FFF9F0] pb-8 max-w-[390px] mx-auto">
      {/* Header */}
      <div className="bg-white px-6 pt-6 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate('/ring/engraving')}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Retour"
          >
            <ArrowLeft className="w-6 h-6 text-[#2D2D2D]" />
          </button>
          <h1 className="text-xl text-[#2D2D2D]">Récapitulatif</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Visuel du concept */}
        <div className="bg-gradient-to-br from-[#F4A7C3]/30 to-[#F59E0B]/30 rounded-3xl p-6 mb-6">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <Sparkles className="w-16 h-16 text-[#E8559A]" />
            </div>
            <div className="text-4xl">+</div>
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <Gift className="w-16 h-16 text-[#F59E0B]" />
            </div>
          </div>
          <p className="text-center text-[#2D2D2D]/70 text-sm">
            Votre cadeau surprise 2-en-1
          </p>
        </div>

        {/* Résumé en deux colonnes */}
        <div className="grid grid-cols-1 gap-6 mb-6">
          {/* Savon */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-[#E8559A]" />
              <h2 className="text-lg text-[#2D2D2D]">Savon artisanal</h2>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#2D2D2D]/60">Base</span>
                <span className="text-[#2D2D2D]">{baseNames[giftConfig.soap.base] || '-'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#2D2D2D]/60">Parfum</span>
                <span className="text-[#2D2D2D]">{scentNames[giftConfig.soap.scent] || '-'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#2D2D2D]/60">Couleur</span>
                <span className="text-[#2D2D2D]">{colorNames[giftConfig.soap.color] || '-'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#2D2D2D]/60">Forme</span>
                <span className="text-[#2D2D2D]">{shapeNames[giftConfig.soap.shape] || '-'}</span>
              </div>
              {giftConfig.soap.engraving && (
                <div className="flex justify-between pt-2 border-t border-gray-100">
                  <span className="text-[#2D2D2D]/60">Gravure</span>
                  <span className="text-[#E8559A] italic">"{giftConfig.soap.engraving}"</span>
                </div>
              )}
            </div>
          </div>

          {/* Bague */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Gift className="w-5 h-5 text-[#F59E0B]" />
              <h2 className="text-lg text-[#2D2D2D]">Bague cachée</h2>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#2D2D2D]/60">Modèle</span>
                <span className="text-[#2D2D2D]">{ringNames[giftConfig.ring.model] || '-'}</span>
              </div>
              {giftConfig.ring.engraving && (
                <div className="flex justify-between pt-2 border-t border-gray-100">
                  <span className="text-[#2D2D2D]/60">Gravure</span>
                  <span className="text-[#F59E0B] italic">"{giftConfig.ring.engraving}"</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Prix */}
        <div className="bg-gradient-to-r from-[#E8559A] to-[#F59E0B] rounded-2xl p-6 text-white mb-6">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-sm opacity-90">Prix total</div>
              <div className="text-3xl">{price.toFixed(2)} €</div>
            </div>
            <div className="text-right">
              <div className="text-xs opacity-75">Livraison offerte</div>
              <div className="text-xs opacity-75">5-7 jours ouvrés</div>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="bg-[#FDE68A]/30 rounded-2xl p-4 mb-6">
          <p className="text-sm text-[#2D2D2D]/70 text-center">
            ✨ Chaque coffret est fabriqué à la main avec amour
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white px-6 py-4 shadow-lg max-w-[390px] mx-auto">
        <Button
          onClick={() => navigate('/confirmation')}
          className="w-full flex items-center justify-center gap-2"
        >
          <ShoppingCart className="w-5 h-5" />
          Ajouter au panier
        </Button>
      </div>
    </div>
  );
}
