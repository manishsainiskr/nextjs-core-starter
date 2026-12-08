import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const rootDir = process.cwd();
const examplePath = resolve(rootDir, '.env.example');
const localPath = resolve(rootDir, '.env.local');

function parseEnvKeys(content) {
  const keys = new Set();
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex > 0) {
      keys.add(line.slice(0, eqIndex).trim());
    }
  }
  return keys;
}

if (!existsSync(examplePath)) {
  console.error('Error: .env.example is missing.');
  process.exit(1);
}

const exampleKeys = parseEnvKeys(readFileSync(examplePath, 'utf8'));
const requiredKeys = [
  'NEXT_PUBLIC_APP_NAME',
  'NEXT_PUBLIC_APP_URL',
  'NEXT_PUBLIC_API_URL',
  'API_BASE_URL',
  'AUTH_ADAPTER',
  'AUTH_SESSION_SECRET',
];

const missingRequired = requiredKeys.filter((k) => !exampleKeys.has(k));
if (missingRequired.length > 0) {
  console.error(`Error: .env.example is missing required keys: ${missingRequired.join(', ')}`);
  process.exit(1);
}

if (existsSync(localPath)) {
  const localKeys = parseEnvKeys(readFileSync(localPath, 'utf8'));
  const missingInLocal = [...exampleKeys].filter((k) => !localKeys.has(k));
  if (missingInLocal.length > 0) {
    console.warn(
      `Warning: .env.local is missing keys from .env.example: ${missingInLocal.join(', ')}`,
    );
  }
}

console.log(`Environment template validated (${exampleKeys.size} keys defined in .env.example).`);
