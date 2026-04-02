import { RouterProvider } from 'react-router';
import { GiftProvider } from './context/GiftContext';
import { ThemeProvider } from './context/ThemeContext';
import { router } from './routes';

export default function App() {
  return (
    <ThemeProvider>
      <GiftProvider>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:text-[#2D2D2D] focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#E8559A]"
        >
          Aller au contenu principal
        </a>
        <RouterProvider router={router} />
      </GiftProvider>
    </ThemeProvider>
  );
}
