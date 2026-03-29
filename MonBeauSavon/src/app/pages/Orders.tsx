import { Package, ChevronRight, CheckCircle2 } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';

export function Orders() {
  return (
    <div className="min-h-screen bg-background pb-24 max-w-[390px] mx-auto">
      <div className="px-6 pt-12 pb-8">
        <h1 className="text-3xl font-medium text-foreground mb-8">Mes commandes</h1>
        
        <div className="space-y-4">
          <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center">
                  <Package className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Coffret 2-en-1</h3>
                  <p className="text-sm text-foreground/60">Livré le 24 Avril 2026</p>
                </div>
              </div>
              <span className="text-primary font-medium text-sm">34,90 €</span>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-[#F59E0B] bg-[#FDE68A]/30 w-fit px-3 py-1 rounded-full mb-4">
              <CheckCircle2 className="w-4 h-4" />
              <span>Cadeau livré</span>
            </div>
            
            <button className="w-full py-3 flex items-center justify-between text-sm font-medium border-t border-border mt-2 pt-4 group cursor-pointer hover:bg-black/5 rounded-b-md px-2 -mx-2 transition-colors">
              <span className="text-foreground">Détails de la commande</span>
              <ChevronRight className="w-4 h-4 text-foreground/40 group-hover:text-primary transition-colors" />
            </button>
          </div>
        </div>
      </div>
      
      <BottomNav />
    </div>
  );
}
