import { Link, useRouteError } from 'react-router-dom';

export default function RouteError() {
  const err = useRouteError();
  console.error('[SimulateX] route error', err);
  return (
    <div role="alert" className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="font-display text-2xl font-semibold text-fg">Something went wrong</h1>
      <Link to="/" className="mt-6 inline-block rounded-xl bg-accent px-5 py-3 font-semibold text-on-accent">Back to home</Link>
    </div>
  );
}
