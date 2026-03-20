/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Aviation from './pages/Aviation';
import Stays from './pages/Stays';
import Yachts from './pages/Yachts';
import Gaming from './pages/Gaming';
import Dining from './pages/Dining';
import Spa from './pages/Spa';
import Membership from './pages/Membership';
import Partners from './pages/Partners';
import PlatinumPartner from './pages/PlatinumPartner';
import Booking from './pages/Booking';
import About from './pages/About';
import Contact from './pages/Contact';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'services/aviation', element: <Aviation /> },
      { path: 'services/stays', element: <Stays /> },
      { path: 'services/yachts', element: <Yachts /> },
      { path: 'services/gaming', element: <Gaming /> },
      { path: 'services/dining', element: <Dining /> },
      { path: 'services/spa', element: <Spa /> },
      { path: 'membership', element: <Membership /> },
      { path: 'partners', element: <Partners /> },
      { path: 'partners/platinum', element: <PlatinumPartner /> },
      { path: 'book/:service', element: <Booking /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
