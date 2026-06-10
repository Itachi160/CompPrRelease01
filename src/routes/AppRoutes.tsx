import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import GlobalLayout from '../layouts/GlobalLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import Projects from '../pages/Projects';
import Careers from '../pages/Careers';
import Contact from '../pages/Contact';

const router = createBrowserRouter([
  {
    path: '/',
    element: <GlobalLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/services', element: <Services /> },
      { path: '/projects', element: <Projects /> },
      { path: '/careers', element: <Careers /> },
      { path: '/contact', element: <Contact /> },
    ],
  },
]);

export default function AppRoutes() {
  return <RouterProvider router={router} />;
}
