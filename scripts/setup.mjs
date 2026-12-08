import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { stdin as input, stdout as output } from 'node:process';
import readline from 'node:readline/promises';

const rootDir = process.cwd();
const pkgPath = resolve(rootDir, 'package.json');
const envExamplePath = resolve(rootDir, '.env.example');
const envLocalPath = resolve(rootDir, '.env.local');

function sanitizePackageName(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '-')
    .replace(/^-+|-+$/g, '');
}

function updateEnvContent(template, updates) {
  const lines = template.split(/\r?\n/);
  return lines
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) return line;
      const eqIndex = line.indexOf('=');
      if (eqIndex <= 0) return line;
      const key = line.slice(0, eqIndex).trim();
      if (Object.prototype.hasOwnProperty.call(updates, key)) {
        return `${key}="${String(updates[key]).replace(/"/g, '\\"')}"`;
      }
      return line;
    })
    .join('\n');
}

async function main() {
  const isTty = Boolean(input.isTTY);
  const rl = isTty ? readline.createInterface({ input, output }) : null;
  const pipedLines = isTty ? [] : readFileSync(0, 'utf8').split(/\r?\n/);
  let pipedIndex = 0;

  const ask = async (prompt, fallback = '') => {
    if (rl) {
      try {
        const answer = await rl.question(prompt);
        return answer.trim() || fallback;
      } catch {
        return fallback;
      }
    }
    output.write(`${prompt}\n`);
    const line = pipedLines[pipedIndex++] ?? '';
    return line.trim() || fallback;
  };

  try {
    console.log('\n=== nextjs-core-starter Interactive Setup ===\n');

    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
    const projectName = sanitizePackageName(
      await ask(`Project package name (${pkg.name}): `, pkg.name),
    );
    const appTitle = await ask('Application title (Core Starter): ', 'Core Starter');
    const description = await ask(
      'Description (Enterprise Next.js application): ',
      'Enterprise Next.js application',
    );
    const websiteUrl = await ask('Website URL (http://localhost:3000): ', 'http://localhost:3000');
    const apiBaseUrl = await ask(
      'Backend API URL (http://localhost:8080/api): ',
      'http://localhost:8080/api',
    );
    const authChoice = await ask('Enable authentication? (y/n) [y]: ', 'y');
    const defaultLocale = await ask('Default locale (en/hi) [en]: ', 'en');
    const currency = await ask('Default currency (USD/INR/EUR) [USD]: ', 'USD');
    const darkModeChoice = await ask('Enable dark mode? (y/n) [y]: ', 'y');
    const analyticsChoice = await ask('Enable analytics? (y/n) [n]: ', 'n');
    const i18nChoice = await ask('Enable multilingual (i18n)? (y/n) [n]: ', 'n');

    if (existsSync(envLocalPath)) {
      const overwrite = await ask('.env.local already exists. Overwrite it? (y/n) [n]: ', 'n');
      if (overwrite.toLowerCase() !== 'y') {
        console.log('Aborted without overwriting .env.local.');
        return;
      }
    }

    pkg.name = projectName || pkg.name;
    pkg.description = description;
    writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');

    const lockPath = resolve(rootDir, 'package-lock.json');
    if (existsSync(lockPath)) {
      const lockJson = JSON.parse(readFileSync(lockPath, 'utf8'));
      lockJson.name = pkg.name;
      if (lockJson.packages && lockJson.packages['']) {
        lockJson.packages[''].name = pkg.name;
      }
      writeFileSync(lockPath, `${JSON.stringify(lockJson, null, 2)}\n`, 'utf8');
    }

    const template = readFileSync(envExamplePath, 'utf8');
    const updatedEnv = updateEnvContent(template, {
      NEXT_PUBLIC_APP_NAME: appTitle,
      NEXT_PUBLIC_APP_DESCRIPTION: description,
      NEXT_PUBLIC_APP_URL: websiteUrl,
      NEXT_PUBLIC_APP_LOCALE: defaultLocale,
      NEXT_PUBLIC_APP_CURRENCY: currency.toUpperCase(),
      API_BASE_URL: apiBaseUrl,
      NEXT_PUBLIC_FEATURE_AUTH: authChoice.toLowerCase() === 'y' ? 'true' : 'false',
      NEXT_PUBLIC_FEATURE_DARK_MODE: darkModeChoice.toLowerCase() === 'y' ? 'true' : 'false',
      NEXT_PUBLIC_FEATURE_ANALYTICS: analyticsChoice.toLowerCase() === 'y' ? 'true' : 'false',
      NEXT_PUBLIC_FEATURE_I18N: i18nChoice.toLowerCase() === 'y' ? 'true' : 'false',
    });

    writeFileSync(envLocalPath, updatedEnv, 'utf8');

    const enMessagesPath = resolve(rootDir, 'messages', 'en.json');
    if (existsSync(enMessagesPath)) {
      const enMessages = JSON.parse(readFileSync(enMessagesPath, 'utf8'));
      if (enMessages.common) {
        enMessages.common.appName = appTitle;
        writeFileSync(enMessagesPath, `${JSON.stringify(enMessages, null, 2)}\n`, 'utf8');
      }
    }

    console.log('\nSetup complete!');
    console.log('Next steps:');
    console.log('  1. Review .env.local and set AUTH_SESSION_SECRET for production.');
    console.log('  2. Run `npm run validate` to verify environment, types, lint, and tests.');
    console.log('  3. Run `npm run dev` to start the development server.\n');
  } finally {
    rl?.close();
  }
}

main().catch((err) => {
  console.error('Setup failed:', err);
  process.exit(1);
});
