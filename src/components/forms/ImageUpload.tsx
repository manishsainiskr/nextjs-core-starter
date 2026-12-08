'use client';

import { useEffect, useState } from 'react';
import { FileUpload, type FileUploadProps } from './FileUpload';

export interface ImageUploadProps extends Omit<FileUploadProps, 'accept' | 'allowedMimeTypes'> {
  onImageSelected: (file: File | null) => void;
}

const IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'] as const;

export function ImageUpload({ onImageSelected, ...props }: ImageUploadProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <div className="space-y-3">
      <FileUpload
        {...props}
        accept={IMAGE_MIME_TYPES.join(',')}
        allowedMimeTypes={IMAGE_MIME_TYPES}
        multiple={false}
        onFilesSelected={(files) => {
          const file = files[0] ?? null;
          if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
          }
          setPreviewUrl(file ? URL.createObjectURL(file) : null);
          onImageSelected(file);
        }}
      />
      {previewUrl ? (
        <div className="border-border overflow-hidden rounded-md border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={previewUrl} alt="Selected preview" className="h-32 w-auto object-cover" />
        </div>
      ) : null}
    </div>
  );
}
