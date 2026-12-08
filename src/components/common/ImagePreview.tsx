'use client';

import { useState } from 'react';
import { Dialog } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export interface ImagePreviewProps {
  src: string;
  alt: string;
  className?: string;
}

export function ImagePreview({ src, alt, className }: ImagePreviewProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn('border-border overflow-hidden rounded-md border', className)}
        aria-label={`Preview ${alt}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      </button>

      <Dialog open={open} onOpenChange={setOpen} title={alt} className="max-w-3xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="max-h-[75vh] w-full rounded-md object-contain" />
      </Dialog>
    </>
  );
}
