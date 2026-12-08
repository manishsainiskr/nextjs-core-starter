import { appConfig } from '@/config';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 py-16 text-center">
      <div className="space-y-6">
        <span className="border-border bg-secondary text-secondary-foreground inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
          v1.0.0 • Enterprise Next.js Foundation
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{appConfig.name}</h1>
        <p className="text-muted-foreground mx-auto max-w-2xl text-base sm:text-lg">
          {appConfig.description}
        </p>
      </div>
    </main>
  );
}
