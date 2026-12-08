import { appConfig } from '@/config';

export default function MaintenancePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="max-w-md space-y-4">
        <span className="border-border bg-secondary inline-flex rounded-full border px-3 py-1 text-xs font-medium">
          Scheduled Maintenance
        </span>
        <h1 className="text-3xl font-bold tracking-tight">{appConfig.name} is under maintenance</h1>
        <p className="text-muted-foreground text-sm">
          We are performing scheduled upgrades to improve your experience. Please check back
          shortly.
        </p>
      </div>
    </main>
  );
}
