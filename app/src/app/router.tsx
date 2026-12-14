import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import RouteError from '@/pages/RouteError';

const HomePage = lazy(() => import('@/pages/HomePage'));
const NotFound = lazy(() => import('@/pages/NotFound'));

/** Each migrated page is a lazy route, so opening one page never downloads the others. */
export const router = createBrowserRouter([
  { path: '/', element: <AppLayout />, errorElement: <RouteError />, children: [{ index: true, element: <HomePage /> }, { path: '*', element: <NotFound /> }] },
]);
