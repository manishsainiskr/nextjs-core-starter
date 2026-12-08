'use client';

import { useId, useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { validateFile, type FileValidationOptions } from '@/lib/api/files';
import { FormField } from './FormField';

export interface FileUploadProps extends FileValidationOptions {
  label?: string;
  description?: string;
  accept?: string;
  multiple?: boolean;
  onFilesSelected: (files: File[]) => void;
}

export function FileUpload({
  label = 'Upload file',
  description,
  accept,
  multiple = false,
  maxSizeBytes,
  allowedMimeTypes,
  onFilesSelected,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState<string | undefined>();
  const [selectedNames, setSelectedNames] = useState<string[]>([]);
  const fieldId = useId();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;

    for (const file of files) {
      const result = validateFile(file, { maxSizeBytes, allowedMimeTypes });
      if (!result.valid) {
        setError(result.error);
        return;
      }
    }

    setError(undefined);
    setSelectedNames(files.map((f) => f.name));
    onFilesSelected(files);
  };

  return (
    <FormField id={fieldId} label={label} description={description} error={error}>
      <div className="border-border flex flex-col items-start gap-2 rounded-md border border-dashed p-4">
        <input
          ref={inputRef}
          id={fieldId}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleChange}
          className="sr-only"
        />
        <Button type="button" variant="outline" onClick={() => inputRef.current?.click()}>
          <Upload className="h-4 w-4" aria-hidden="true" />
          <span>Choose {multiple ? 'files' : 'file'}</span>
        </Button>
        {selectedNames.length > 0 ? (
          <p className="text-muted-foreground text-xs">{selectedNames.join(', ')}</p>
        ) : null}
      </div>
    </FormField>
  );
}
