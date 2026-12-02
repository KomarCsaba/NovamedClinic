'use client';

import { useEffect } from 'react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container-page flex min-h-[55vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow mb-5">Error</p>
      <h1 className="section-title max-w-2xl">Valami nem sikerült / Something went wrong</h1>
      <p className="lead mt-4 max-w-xl">
        Kérjük, próbáld újra később. / Please try again later.
      </p>
      <button type="button" onClick={reset} className="button-primary mt-8">
        Újrapróbálás / Try again
      </button>
    </section>
  );
}
