import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Gift, Sparkles, Home } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../components/Button';
import { useGift } from '../context/GiftContext';

export function Confirmation() {
  const navigate = useNavigate();
  const { resetConfig } = useGift();

  useEffect(() => {
    // Animation de confettis ou célébration
  }, []);

  const handleGoHome = () => {
    resetConfig();
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF9F0] to-[#FFE4F0] flex items-center justify-center px-6 max-w-[390px] mx-auto">
      <div className="text-center">
        {/* Animation du savon qui s'ouvre */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mb-8"
        >
          <div className="relative">
            {/* Savon */}
            <motion.div
              initial={{ x: 0 }}
              animate={{ x: -30 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="inline-block"
            >
              <div className="w-28 h-28 bg-gradient-to-br from-[#F4A7C3] to-[#E8559A] rounded-3xl flex items-center justify-center shadow-xl">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
            </motion.div>

            {/* Bague qui apparaît */}
            <motion.div
              initial={{ scale: 0, x: -30, opacity: 0 }}
              animate={{ scale: 1, x: 30, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="inline-block ml-4"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-[#F59E0B] to-[#D97706] rounded-full flex items-center justify-center shadow-xl animate-pulse">
                <Gift className="w-12 h-12 text-white" />
              </div>
            </motion.div>
          </div>

          {/* Particules de brillance */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
                y: [0, -50],
              }}
              transition={{
                duration: 2,
                delay: 1.5 + i * 0.1,
                repeat: Infinity,
                repeatDelay: 2,
              }}
              className="absolute"
              style={{
                top: '50%',
                left: '50%',
                marginLeft: `${(i - 4) * 20}px`,
              }}
            >
              <Sparkles className="w-4 h-4 text-[#F59E0B]" />
            </motion.div>
          ))}
        </motion.div>

        {/* Message de confirmation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <h1 className="text-3xl text-[#2D2D2D] mb-3">
            Commande confirmée ! 🎉
          </h1>
          <p className="text-lg text-[#2D2D2D]/70 mb-2">
            Votre cadeau surprise est en fabrication !
          </p>
          <p className="text-sm text-[#2D2D2D]/60 mb-8">
            Délai estimé : 5 à 7 jours ouvrés
          </p>

          {/* Informations supplémentaires */}
          <div className="bg-white rounded-2xl p-6 shadow-lg mb-8 max-w-sm mx-auto">
            <div className="space-y-3 text-sm text-left">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#F4A7C3]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-[#E8559A] rounded-full" />
                </div>
                <div>
                  <p className="text-[#2D2D2D]">Fabrication artisanale</p>
                  <p className="text-[#2D2D2D]/60 text-xs">Chaque pièce est unique</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#F4A7C3]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-[#E8559A] rounded-full" />
                </div>
                <div>
                  <p className="text-[#2D2D2D]">Emballage cadeau inclus</p>
                  <p className="text-[#2D2D2D]/60 text-xs">Prêt à offrir</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#F4A7C3]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-[#E8559A] rounded-full" />
                </div>
                <div>
                  <p className="text-[#2D2D2D]">Livraison suivie</p>
                  <p className="text-[#2D2D2D]/60 text-xs">Vous recevrez un email de suivi</p>
                </div>
              </div>
            </div>
          </div>

          <Button
            onClick={handleGoHome}
            className="flex items-center justify-center gap-2 px-8"
          >
            <Home className="w-5 h-5" />
            Retour à l'accueil
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
