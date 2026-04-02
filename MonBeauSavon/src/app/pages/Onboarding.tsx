import { useNavigate } from 'react-router';
import { Gift, Sparkles } from 'lucide-react';
import { Button } from '../components/Button';

export function Onboarding() {
  const navigate = useNavigate();

  return (
    <div id="main-content" className="min-h-screen bg-gradient-to-b from-[#FFF9F0] to-[#FFE4F0] flex flex-col items-center justify-center px-6 max-w-[390px] mx-auto">
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Illustration du savon avec bague */}
        <div className="relative mb-8" aria-hidden="true">
          <div className="w-48 h-48 bg-gradient-to-br from-[#F4A7C3] to-[#E8559A] rounded-full flex items-center justify-center shadow-2xl">
            <div className="w-40 h-40 bg-white rounded-full flex items-center justify-center">
              <div className="relative">
                <Gift className="w-20 h-20 text-[#F4A7C3]" />
                <div className="absolute -top-2 -right-2 bg-[#F59E0B] rounded-full p-2 shadow-lg animate-pulse">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
          {/* Effet de brillance */}
          <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-[#F59E0B]/40 to-transparent rounded-full blur-xl animate-pulse" />
        </div>

        {/* Tagline */}
        <h1 className="text-3xl text-center mb-3 text-[#2D2D2D]">
          Un savon. Une bague. Une surprise.
        </h1>

        {/* Sous-titre */}
        <p className="text-center text-[#2D2D2D]/70 mb-8 max-w-sm px-4">
          Offre un cadeau unique, fait main, avec une surprise cachée dedans.
        </p>

        {/* CTA */}
        <Button onClick={() => navigate('/home')} className="px-8 shadow-lg">
          Créer mon cadeau
        </Button>

        {/* Points de pagination — accessibles */}
        <div
          role="tablist"
          aria-label="Progression de l'introduction"
          className="mt-12 flex gap-2"
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              role="tab"
              aria-selected={i === 0}
              aria-label={`Étape ${i + 1} sur 3`}
              tabIndex={i === 0 ? 0 : -1}
              className={`w-2 h-2 rounded-full ${
                i === 0 ? 'bg-[#E8559A]' : 'bg-[#F4A7C3]/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
