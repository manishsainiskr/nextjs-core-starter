import { Loader } from './Loader';

export function PageLoader({ label = 'Loading page...' }: { label?: string }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 p-6">
      <Loader size="lg" label={label} />
      <p className="text-muted-foreground text-sm">{label}</p>
    </div>
  );
}
