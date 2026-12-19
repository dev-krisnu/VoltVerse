import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div role="alert" className="mx-auto max-w-md py-20 text-center">
      <h1 className="font-display text-2xl font-semibold text-fg">Page not found</h1>
      <Link to="/" className="mt-6 inline-block rounded-xl bg-accent px-5 py-3 font-semibold text-on-accent">Back to home</Link>
    </div>
  );
}
