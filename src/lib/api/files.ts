export interface FileValidationOptions {
  maxSizeBytes?: number;
  allowedMimeTypes?: readonly string[];
}

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

const DEFAULT_MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export function validateFile(
  file: File,
  options: FileValidationOptions = {},
): FileValidationResult {
  const maxSize = options.maxSizeBytes ?? DEFAULT_MAX_SIZE_BYTES;
  if (file.size > maxSize) {
    const maxMb = (maxSize / (1024 * 1024)).toFixed(1);
    return { valid: false, error: `File "${file.name}" exceeds the ${maxMb} MB limit.` };
  }

  if (options.allowedMimeTypes && options.allowedMimeTypes.length > 0) {
    if (!options.allowedMimeTypes.includes(file.type)) {
      return {
        valid: false,
        error: `File type "${file.type || 'unknown'}" is not allowed.`,
      };
    }
  }

  return { valid: true };
}

export function buildMultipartFormData(
  files: File | File[],
  fieldName = 'file',
  extraFields?: Record<string, string | Blob>,
): FormData {
  const formData = new FormData();
  const fileList = Array.isArray(files) ? files : [files];

  for (const file of fileList) {
    formData.append(fieldName, file);
  }

  if (extraFields) {
    for (const [key, value] of Object.entries(extraFields)) {
      formData.append(key, value);
    }
  }

  return formData;
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  if (typeof window === 'undefined') {
    return;
  }
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
