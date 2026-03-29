import { createBrowserRouter } from 'react-router';
import { Onboarding } from './pages/Onboarding';
import { Home } from './pages/Home';
import { SoapBase } from './pages/soap/SoapBase';
import { SoapScent } from './pages/soap/SoapScent';
import { SoapAppearance } from './pages/soap/SoapAppearance';
import { SoapEngraving } from './pages/soap/SoapEngraving';
import { Transition } from './pages/Transition';
import { RingModel } from './pages/ring/RingModel';
import { RingEngraving } from './pages/ring/RingEngraving';
import { Summary } from './pages/Summary';
import { Confirmation } from './pages/Confirmation';
import { Orders } from './pages/Orders';
import { Profile } from './pages/Profile';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Onboarding,
  },
  {
    path: '/home',
    Component: Home,
  },
  {
    path: '/soap/base',
    Component: SoapBase,
  },
  {
    path: '/soap/scent',
    Component: SoapScent,
  },
  {
    path: '/soap/appearance',
    Component: SoapAppearance,
  },
  {
    path: '/soap/engraving',
    Component: SoapEngraving,
  },
  {
    path: '/transition',
    Component: Transition,
  },
  {
    path: '/ring/model',
    Component: RingModel,
  },
  {
    path: '/ring/engraving',
    Component: RingEngraving,
  },
  {
    path: '/summary',
    Component: Summary,
  },
  {
    path: '/confirmation',
    Component: Confirmation,
  },
  {
    path: '/orders',
    Component: Orders,
  },
  {
    path: '/profile',
    Component: Profile,
  },
]);
