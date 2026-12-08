'use client';

import { useCallback, useRef, useState } from 'react';
import { uploadFiles } from '@/lib/api/client';
import { buildMultipartFormData, validateFile, type FileValidationOptions } from '@/lib/api/files';
import { normalizeApiError } from '@/lib/api/errors';

export interface UseFileUploadOptions extends FileValidationOptions {
  url: string;
  fieldName?: string;
}

export function useFileUpload<TResponse = unknown>(options: UseFileUploadOptions) {
  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const upload = useCallback(
    async (files: File | File[], extraFields?: Record<string, string | Blob>) => {
      const fileList = Array.isArray(files) ? files : [files];
      for (const file of fileList) {
        const validation = validateFile(file, options);
        if (!validation.valid) {
          setError(validation.error ?? 'Invalid file.');
          return null;
        }
      }

      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsUploading(true);
      setError(null);
      setProgress(0);

      try {
        const formData = buildMultipartFormData(fileList, options.fieldName, extraFields);
        const result = await uploadFiles<TResponse>(
          options.url,
          formData,
          setProgress,
          controller.signal,
        );
        return result.data;
      } catch (err) {
        const normalized = normalizeApiError(err);
        setError(normalized.message);
        return null;
      } finally {
        setIsUploading(false);
      }
    },
    [options],
  );

  const cancel = useCallback(() => {
    abortControllerRef.current?.abort();
  }, []);

  return { upload, cancel, progress, isUploading, error };
}
