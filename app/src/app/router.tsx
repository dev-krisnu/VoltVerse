import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import RouteError from '@/pages/RouteError';
import { localCatalogueRepository } from '@/services/local/catalogueRepository';

const HomePage = lazy(() => import('@/pages/HomePage'));
const NotFound = lazy(() => import('@/pages/NotFound'));
const CataloguePage = lazy(() => import('@/features/catalogue/CataloguePage'));

/** Each migrated page is a lazy route, so opening one page never downloads the others. */
export const router = createBrowserRouter([
  { path: '/', element: <AppLayout />, errorElement: <RouteError />, children: [{ index: true, element: <HomePage /> }, { path: '*', element: <NotFound /> }] },
  ...localCatalogueRepository.getAll().map(p => ({ path: `/${p.slug}`, element: <CataloguePage slug={p.slug} />, errorElement: <RouteError /> })),
]);
