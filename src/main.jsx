import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { registerSW } from 'virtual:pwa-register';
import AppRouter from '@/routes/AppRouter';
import '@/styles/global.css';

registerSW({ immediate: true });

createRoot(document.getElementById('root')).render(

    <RouterProvider router={AppRouter} />
  
);
