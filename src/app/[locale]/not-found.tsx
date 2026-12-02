import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[55vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow mb-5">404</p>
      <h1 className="section-title max-w-2xl">Az oldal nem található / Page not found</h1>
      <p className="lead mt-4 max-w-xl">
        A keresett oldal nem létezik, vagy a hivatkozás elavult.
        <br />
        The page you are looking for does not exist, or the link is outdated.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/hu" className="button-primary">
          <Home aria-hidden="true" className="h-4 w-4" />
          Főoldal
        </Link>
        <Link href="/en" className="button-secondary">
          Home
        </Link>
      </div>
    </section>
  );
}
