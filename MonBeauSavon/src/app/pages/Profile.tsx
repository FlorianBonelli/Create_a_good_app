import { useEffect, useState } from 'react';
import { User, LogOut, ChevronRight, Moon, Type, Vibrate, Globe, Info } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { useTheme } from '../context/ThemeContext';
import { Switch } from '../components/ui/switch';
import { Slider } from '../components/ui/slider';

export function Profile() {
  const { isDark, toggleTheme } = useTheme();
  
  // Font Size
  const [fontSize, setFontSize] = useState<number>(() => {
    const saved = localStorage.getItem('fontSize');
    return saved ? parseInt(saved, 10) : 16;
  });

  useEffect(() => {
    document.documentElement.style.setProperty('--font-size', `${fontSize}px`);
    localStorage.setItem('fontSize', fontSize.toString());
  }, [fontSize]);

  // Haptics
  const [haptics, setHaptics] = useState<boolean>(() => {
    const saved = localStorage.getItem('haptics');
    // Enabled by default if supported
    return saved ? saved === 'true' : typeof navigator.vibrate === 'function';
  });

  const handleHapticsChange = (enabled: boolean) => {
    setHaptics(enabled);
    localStorage.setItem('haptics', enabled.toString());
    if (enabled && navigator.vibrate) navigator.vibrate(10);
  };

  return (
    <div id="main-content" className="min-h-screen bg-background pb-32 max-w-[390px] mx-auto overflow-y-auto">
      <div className="px-6 pt-12 pb-6">
        <h1 className="text-3xl font-medium text-foreground mb-8">Profil</h1>
        
        <div className="flex items-center gap-4 mb-8">
          <div className="w-20 h-20 bg-secondary/30 rounded-full flex items-center justify-center border-2 border-primary/20">
            <User className="w-10 h-10 text-primary" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-foreground">Aline Dubois</h2>
            <p className="text-foreground/60 text-sm mt-1">aline.dubois@exemple.fr</p>
          </div>
        </div>

        {/* Préférences d'accessibilité */}
        <section className="mb-8" aria-labelledby="accessibility-heading">
          <h3 id="accessibility-heading" className="text-sm font-medium text-foreground/50 uppercase tracking-wider mb-3 ml-2">
            Préférences
          </h3>
          <div className="space-y-1">
            <div className="bg-card rounded-t-xl p-4 flex items-center justify-between border border-border border-b-0 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Moon className="w-4 h-4 text-primary" aria-hidden="true" />
                </div>
                <label htmlFor="dark-mode-switch" className="font-medium text-foreground">Mode sombre</label>
              </div>
              <Switch 
                id="dark-mode-switch" 
                checked={isDark} 
                onCheckedChange={toggleTheme}
                aria-label="Activer le mode sombre"
              />
            </div>

            <div className="bg-card p-4 flex items-center justify-between border-x border-border shadow-sm">
              <div className="flex items-center gap-3 w-32">
                <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Type className="w-4 h-4 text-primary" aria-hidden="true" />
                </div>
                <label className="font-medium text-foreground">Texte</label>
              </div>
              <div className="flex-1 px-4 flex items-center gap-3">
                <span className="text-xs text-foreground/50" aria-hidden="true">A</span>
                <Slider
                  defaultValue={[fontSize]}
                  value={[fontSize]}
                  max={20}
                  min={14}
                  step={2}
                  onValueChange={(vals) => setFontSize(vals[0])}
                  className="flex-1"
                  aria-label="Taille du texte"
                />
                <span className="text-lg text-foreground/50 font-medium" aria-hidden="true">A</span>
              </div>
            </div>

            <div className="bg-card rounded-b-xl p-4 flex items-center justify-between border border-border border-t-0 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Vibrate className="w-4 h-4 text-primary" aria-hidden="true" />
                </div>
                <label htmlFor="haptics-switch" className="font-medium text-foreground">Retour haptique</label>
              </div>
              <Switch 
                id="haptics-switch" 
                checked={haptics} 
                onCheckedChange={handleHapticsChange}
                aria-label="Activer le retour haptique"
              />
            </div>
          </div>
        </section>

        {/* Section Langue & À propos */}
        <section className="mb-8" aria-labelledby="other-heading">
          <h3 id="other-heading" className="text-sm font-medium text-foreground/50 uppercase tracking-wider mb-3 ml-2">
            Général
          </h3>
          <div className="space-y-1">
            <div className="bg-card rounded-t-xl p-4 flex items-center justify-between border border-border border-b-0 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Globe className="w-4 h-4 text-primary" aria-hidden="true" />
                </div>
                <label htmlFor="language-select" className="font-medium text-foreground">Langue</label>
              </div>
              <select 
                id="language-select" 
                className="bg-transparent text-foreground/70 font-medium focus:outline-none"
                aria-label="Sélectionner la langue"
              >
                <option value="fr">Français</option>
                <option value="en">English (US)</option>
              </select>
            </div>

            <div className="bg-card rounded-b-xl p-4 flex items-center justify-between border border-border shadow-sm cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Info className="w-4 h-4 text-primary" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-foreground">À propos</span>
                  <span className="text-xs text-foreground/50">Mon Beau Savon v1.0.0</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-foreground/40" />
            </div>
          </div>
        </section>

        <button className="w-full mt-8 py-4 rounded-xl flex items-center justify-center gap-2 text-primary font-medium border border-primary/30 bg-primary/5 hover:bg-primary/10 cursor-pointer transition-colors">
          <LogOut className="w-5 h-5" aria-hidden="true" />
          <span>Se déconnecter</span>
        </button>
      </div>
      
      <BottomNav />
    </div>
  );
}
