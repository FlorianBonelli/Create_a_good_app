import { User, Settings, Heart, Bell, LogOut, ChevronRight } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';

export function Profile() {
  return (
    <div className="min-h-screen bg-background pb-24 max-w-[390px] mx-auto">
      <div className="px-6 pt-12 pb-6">
        <h1 className="text-3xl font-medium text-foreground mb-8">Profil</h1>
        
        <div className="flex items-center gap-4 mb-8">
          <div className="w-20 h-20 bg-secondary/30 rounded-full flex items-center justify-center border-2 border-primary/20">
            <User className="w-10 h-10 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-foreground">Aline Dubois</h2>
            <p className="text-foreground/60 text-sm mt-1">aline.dubois@exemple.fr</p>
          </div>
        </div>

        <div className="space-y-3">
          <button className="w-full bg-card rounded-xl p-4 flex items-center justify-between shadow-sm border border-border cursor-pointer hover:bg-black/5 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                <Settings className="w-4 h-4 text-primary" />
              </div>
              <span className="font-medium text-foreground">Paramètres du compte</span>
            </div>
            <ChevronRight className="w-5 h-5 text-foreground/40" />
          </button>

          <button className="w-full bg-card rounded-xl p-4 flex items-center justify-between shadow-sm border border-border cursor-pointer hover:bg-black/5 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                <Heart className="w-4 h-4 text-primary" />
              </div>
              <span className="font-medium text-foreground">Mes créations favorites</span>
            </div>
            <ChevronRight className="w-5 h-5 text-foreground/40" />
          </button>

          <button className="w-full bg-card rounded-xl p-4 flex items-center justify-between shadow-sm border border-border cursor-pointer hover:bg-black/5 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                <Bell className="w-4 h-4 text-primary" />
              </div>
              <span className="font-medium text-foreground">Notifications</span>
            </div>
            <ChevronRight className="w-5 h-5 text-foreground/40" />
          </button>
        </div>

        <button className="w-full mt-8 py-4 rounded-xl flex items-center justify-center gap-2 text-primary font-medium border border-primary/30 bg-primary/5 hover:bg-primary/10 cursor-pointer transition-colors">
          <LogOut className="w-5 h-5" />
          <span>Se déconnecter</span>
        </button>
      </div>
      
      <BottomNav />
    </div>
  );
}
