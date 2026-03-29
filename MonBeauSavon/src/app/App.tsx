import { RouterProvider } from 'react-router';
import { GiftProvider } from './context/GiftContext';
import { router } from './routes';

export default function App() {
  return (
    <GiftProvider>
      <RouterProvider router={router} />
    </GiftProvider>
  );
}
