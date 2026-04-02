import { Package, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router';
import { BottomNav } from '../components/BottomNav';
import { Button } from '../components/Button';
import { useState } from 'react';

export function Orders() {
  const navigate = useNavigate();
  // On met false par défaut pour voir l'empty state pour la démo du hackathon
  const [hasOrders] = useState(false);

  return (
    <div id="main-content" className="min-h-screen bg-background pb-24 max-w-[390px] mx-auto">
      <div className="px-6 pt-12 pb-8 flex flex-col min-h-[calc(100vh-80px)]">
        <h1 className="text-3xl font-medium text-foreground mb-8">Mes commandes</h1>
        
        {hasOrders ? (
          <div className="space-y-4">
            <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center">
                    <Package className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Coffret 2-en-1</h3>
                    <p className="text-sm text-foreground/60">Livré le 24 Avril 2026</p>
                  </div>
                </div>
                <span className="text-primary font-medium text-sm">34,90 €</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-[#F59E0B] bg-[#FDE68A]/30 w-fit px-3 py-1 rounded-full mb-4">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Cadeau livré</span>
              </div>
              
              <button className="w-full py-3 flex items-center justify-between text-sm font-medium border-t border-border mt-2 pt-4 group cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 rounded-b-md px-2 -mx-2 transition-colors">
                <span className="text-foreground">Détails de la commande</span>
                <ChevronRight className="w-4 h-4 text-foreground/40 group-hover:text-primary transition-colors" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-24 h-24 bg-secondary/20 rounded-full flex items-center justify-center">
              <Package className="w-12 h-12 text-primary opacity-80" aria-hidden="true" />
            </div>
            
            <div>
              <h2 className="text-xl font-medium text-foreground mb-2">Aucune commande</h2>
              <p className="text-foreground/60 max-w-[250px] mx-auto text-sm">
                Vous n'avez pas encore créé de cadeau. Commencez à concevoir votre premier savon !
              </p>
            </div>
            
            <Button onClick={() => navigate('/soap/base')} className="px-8 mt-4">
              Créer mon premier cadeau
            </Button>
          </div>
        )}
      </div>
      
      <BottomNav />
    </div>
  );
}
