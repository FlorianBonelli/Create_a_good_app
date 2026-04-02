import { useNavigate } from "react-router";
import { Sparkles, Package, Gift, Sun, Moon } from "lucide-react";
import { Button } from "../components/Button";
import { BottomNav } from "../components/BottomNav";
import { useTheme } from "../context/ThemeContext";

export function Home() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();

  const steps = [
    {
      icon: Sparkles,
      title: "Personnalise ton savon",
      description: "Base, parfum, couleur et forme",
    },
    {
      icon: Gift,
      title: "Choisis ta bague",
      description: "5 modèles élégants disponibles",
    },
    {
      icon: Package,
      title: "Offre la surprise",
      description: "Un cadeau 2-en-1 unique",
    },
  ];

  return (
    <div id="main-content" className="min-h-screen bg-[#FFF9F0] pb-24 max-w-[390px] mx-auto">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#F4A7C3] to-[#E8559A] px-6 pt-12 pb-16 rounded-b-[3rem] relative">
        {/* Bouton dark mode */}
        <button
          onClick={toggleTheme}
          aria-label={isDark ? "Désactiver le mode sombre" : "Activer le mode sombre"}
          className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
        >
          {isDark ? (
            <Sun className="w-5 h-5 text-white" />
          ) : (
            <Moon className="w-5 h-5 text-white" />
          )}
        </button>

        <h1 className="text-3xl text-white mb-3">
          Mon Beau Savon
        </h1>
        <p className="text-white/90 text-xl mb-8">
          La surprise est à l'intérieur
        </p>

        {/* Illustration du concept */}
        <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-6 mb-6">
          <div className="flex items-center justify-center gap-4">
            <div className="relative">
              <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-12 h-12 text-[#F4A7C3]" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#F59E0B] rounded-full flex items-center justify-center">
                <Gift className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="text-white">
              <div className="text-sm opacity-90">
                Un savon artisanal
              </div>
              <div className="text-lg">+ Une bague cachée</div>
            </div>
          </div>
        </div>

        <Button
          onClick={() => navigate("/soap/base")}
          className="w-full shadow-lg bg-white text-[#2D2D2D] hover:bg-gray-50"
        >
          Créer mon cadeau 2-en-1
        </Button>
      </div>

      {/* Comment ça marche */}
      <div className="px-6 py-8">
        <h2 className="text-2xl text-[#2D2D2D] mb-6">
          Comment ça marche
        </h2>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-4 flex items-start gap-4 shadow-sm"
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                  index === 0
                    ? "bg-[#F4A7C3]/20"
                    : index === 1
                      ? "bg-[#F59E0B]/20"
                      : "bg-[#FDE68A]/50"
                }`}
              >
                <step.icon
                  className={`w-6 h-6 ${
                    index === 0
                      ? "text-[#E8559A]"
                      : index === 1
                        ? "text-[#F59E0B]"
                        : "text-[#2D2D2D]"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-[#2D2D2D] mb-1">
                  {step.title}
                </h3>
                <p className="text-sm text-[#2D2D2D]/60">
                  {step.description}
                </p>
              </div>
              <div className="text-2xl text-[#F4A7C3]" aria-hidden="true">
                {index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inspirations */}
      <div className="px-6 pb-8">
        <h2 className="text-2xl text-[#2D2D2D] mb-4">
          Inspirations
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {[
            "Rose romantique",
            "Lavande douce",
            "Vanille gourmande",
          ].map((item, index) => (
            <div
              key={index}
              className="min-w-[160px] bg-gradient-to-br from-[#F4A7C3]/30 to-[#FDE68A]/30 rounded-2xl p-4 flex flex-col items-center justify-center h-32"
            >
              <Sparkles className="w-8 h-8 text-[#E8559A] mb-2" aria-hidden="true" />
              <span className="text-sm text-center text-[#2D2D2D]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}