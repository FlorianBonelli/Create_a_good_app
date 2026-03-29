# Mon Beau Savon 🧼💍

Bienvenue dans le dépôt du projet **Mon Beau Savon**, une application mobile web innovante développée lors du hackathon universitaire (ECE Paris, avril 2026).

## 💡 Le Concept
Mon Beau Savon réinvente le cadeau en proposant un produit 2-en-1 exclusif : **un savon artisanal personnalisable contenant une bague surprise dissimulée à l'intérieur**.

L'application guide l'utilisateur à travers un configurateur immersif pour :
1. **Créer son Savon** (Base, Parfum, Apparence, Gravure)
2. **Choisir sa Surprise** (Modèle de bague, Gravure)

La révélation de la présence de la bague lors de la transition ajoute un effet "Wow" à l'expérience utilisateur !

## 🚀 Stack Technique

- **Langage** : TypeScript (`TSX` / `TS`)
- **Framework UI** : React 18
- **Routing** : React Router v7 (`createBrowserRouter`)
- **State Global** : Context API (`GiftContext`)
- **Styling** : Tailwind CSS v4 + Variables CSS personnalisées (`theme.css`)
- **Composants UI** : shadcn/ui + MUI Icons
- **Animations** : Framer Motion
- **Build tool** : Vite 6

## 🎨 Charte Graphique & UI

L'application respecte une approche **mobile-first** et une identité visuelle poétique et surprenante :
- `--pink-primary`: `#F4A7C3` (Couleur de fond secondaire, éléments doux)
- `--pink-dark`: `#E8559A` (Couleur des CTA principaux - correspond à `--primary`)
- `--yellow-soft`: `#FDE68A` (Couleur d'accentuation douce)
- `--gold-accent`: `#F59E0B` (Couleur dédiée à la bague surprise)
- `--cream-bg`: `#FFF9F0` (Couleur de fond général - correspond à `--background`)
- `--text-main`: `#2D2D2D` (Texte lisible - correspond à `--foreground`)

L'accessibilité a été prise en compte avec un niveau de contraste approprié, et le projet supporte un mode sombre via les directives de Tailwind et le `theme.css`.

## 📂 Architecture des fichiers

```text
src/
├── app/
│   ├── App.tsx                    # Providers (GiftContext, Router)
│   ├── routes.tsx                 # Déclaration des différentes routes
│   ├── types/                     # Interfaces TypeScript (SoapConfig, RingConfig, GiftConfig)
│   ├── context/GiftContext.tsx    # État global pour le configurateur
│   ├── components/                # Composants réutilisables (BottomNav, Button, etc.)
│   │   └── ui/                    # Composants de base shadcn/ui
│   └── pages/                     # Composants des différentes vues du funnel
│       ├── Onboarding.tsx         # Écran d'accueil
│       ├── Home.tsx               # Menu principal
│       ├── soap/                  # Étapes du configurateur de savon
│       ├── Transition.tsx         # Révélation de la surprise
│       ├── ring/                  # Étapes du configurateur de bague
│       ├── Summary.tsx            # Récapitulatif
│       ├── Confirmation.tsx       # Écran de succès post-achat
│       ├── Orders.tsx             # Historique de commandes
│       └── Profile.tsx            # Profil utilisateur
├── styles/
│   ├── theme.css                  # Design Tokens / Variables CSS
│   └── tailwind.css               # Directives Tailwind v4
└── main.tsx                       # Point d'entrée de l'application
```

## 🧠 State Global (GiftContext)
L'état de la personnalisation (`GiftConfig`) est stocké dans un contexte React (`useGift()`). Il maintient à jour deux entités principales :
- `soap`: `{ base, scent, color, shape, engraving }`
- `ring`: `{ model, engraving }`

## 🛠️ Installation et Lancement

Assurez-vous d'avoir [Node.js](https://nodejs.org/) d'installé sur votre machine.

1. **Cloner le projet ou décompresser l'archive**
2. **Installer les dépendances**
```bash
npm install
# Note : Les dépendances peer 'react' et 'react-dom' sont définies comme optionnelles. 
# Si vous rencontrez des erreurs de paquets manquants, exécutez :
npm install react react-dom
```
3. **Lancer le serveur de développement**
```bash
npm run dev
```
4. **Ouvrir dans le navigateur** : Habituellement `http://localhost:5173`. Affichez l'application avec un format mobile depuis les Developer Tools (`F12`) pour une expérience optimale (largeur ciblée: 390px).

## 🏆 Contexte Hackathon
Développé dans le cadre d'un hackathon à l'**ECE Paris** (Avril 2026). Ce prototype fonctionnel démontre une gestion fluide du flux utilisateur (entonnoir de conversion personnalisé), un design state-of-the-art avec Micro-Interactions, et une excellente maîtrise des outils frontend modernes.