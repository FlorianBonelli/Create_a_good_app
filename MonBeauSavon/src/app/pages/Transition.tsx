import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Sparkles, Gift } from 'lucide-react';
import { motion } from 'motion/react';

export function Transition() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/ring/model');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2D2D2D] to-[#1a1a1a] flex items-center justify-center px-6 max-w-[390px] mx-auto">
      <div className="text-center">
        {/* Animation de la bague qui apparaît */}
        <motion.div
          initial={{ scale: 0, rotate: -180, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative mb-8"
        >
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-[#F59E0B] to-[#D97706] rounded-full flex items-center justify-center shadow-2xl shadow-[#F59E0B]/50">
            <Gift className="w-16 h-16 text-white" />
          </div>
          
          {/* Particules de brillance */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: [0, 1, 0] }}
              transition={{
                duration: 2,
                delay: 0.5 + i * 0.2,
                repeat: Infinity,
                repeatDelay: 1,
              }}
              className="absolute"
              style={{
                top: `${Math.sin(i * 60 * Math.PI / 180) * 80 + 50}%`,
                left: `${Math.cos(i * 60 * Math.PI / 180) * 80 + 50}%`,
              }}
            >
              <Sparkles className="w-4 h-4 text-[#F59E0B]" />
            </motion.div>
          ))}
        </motion.div>

        {/* Texte */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h1 className="text-3xl text-white mb-4">
            Et maintenant…
          </h1>
          <p className="text-xl text-[#F59E0B]">
            la surprise cachée ✨
          </p>
        </motion.div>

        {/* Indicateur de chargement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12"
        >
          <div className="flex justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-[#F59E0B] rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
