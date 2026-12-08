'use client';

import { useEffect } from 'react';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error('[GlobalError]', error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-background text-foreground flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <div className="max-w-md space-y-4">
          <h1 className="text-2xl font-semibold tracking-tight">Application Error</h1>
          <p className="text-muted-foreground text-sm">
            A critical error occurred. Please reload or try again.
          </p>
          {error.digest ? (
            <p className="text-muted-foreground font-mono text-xs">Reference: {error.digest}</p>
          ) : null}
          <button
            type="button"
            onClick={reset}
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors"
          >
            Reload application
          </button>
        </div>
      </body>
    </html>
  );
}
