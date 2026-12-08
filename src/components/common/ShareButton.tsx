'use client';

import { Share2 } from 'lucide-react';
import { Button, type ButtonProps } from '@/components/ui/button';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';

export interface ShareButtonProps extends Omit<ButtonProps, 'onClick'> {
  title: string;
  text?: string;
  url?: string;
}

export function ShareButton({ title, text, url, ...props }: ShareButtonProps) {
  const { copied, copy } = useCopyToClipboard();

  const handleShare = async () => {
    const shareUrl = url ?? (typeof window !== 'undefined' ? window.location.href : '');
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url: shareUrl });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    if (shareUrl) {
      await copy(shareUrl);
    }
  };

  return (
    <Button variant="outline" size="sm" onClick={handleShare} {...props}>
      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{copied ? 'Link copied' : 'Share'}</span>
    </Button>
  );
}
