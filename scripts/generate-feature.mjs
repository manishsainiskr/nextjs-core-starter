import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';

const rawName = process.argv[2];

if (!rawName) {
  console.error('Usage: npm run generate:feature -- <feature-name>');
  process.exit(1);
}

const featureName = rawName.trim().toLowerCase();
if (!/^[a-z][a-z0-9-]*$/.test(featureName)) {
  console.error(
    'Error: Feature name must be lowercase kebab-case (letters, numbers, hyphens), starting with a letter.',
  );
  process.exit(1);
}

const featuresRoot = resolve(process.cwd(), 'src', 'features');
const targetDir = resolve(featuresRoot, featureName);

if (!targetDir.startsWith(`${featuresRoot}${sep}`)) {
  console.error('Error: Invalid feature path.');
  process.exit(1);
}

if (existsSync(targetDir)) {
  console.error(`Error: Feature "${featureName}" already exists at ${targetDir}`);
  process.exit(1);
}

const pascalName = featureName
  .split('-')
  .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
  .join('');

const camelName = pascalName.charAt(0).toLowerCase() + pascalName.slice(1);

const dirs = ['components', 'hooks', 'services', 'schemas', 'types', 'constants', 'tests'];

for (const dir of dirs) {
  mkdirSync(resolve(targetDir, dir), { recursive: true });
}

writeFileSync(
  resolve(targetDir, 'types', `${featureName}.types.ts`),
  `export interface ${pascalName}Item {
  id: string;
  name: string;
  createdAt: string;
}
`,
  'utf8',
);

writeFileSync(
  resolve(targetDir, 'constants', `${featureName}.constants.ts`),
  `export const ${featureName.replace(/-/g, '_').toUpperCase()}_ENDPOINT = '/${featureName}';
`,
  'utf8',
);

writeFileSync(
  resolve(targetDir, 'schemas', `${featureName}.schema.ts`),
  `import { z } from 'zod';

export const create${pascalName}Schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
});

export type Create${pascalName}Input = z.infer<typeof create${pascalName}Schema>;
`,
  'utf8',
);

writeFileSync(
  resolve(targetDir, 'services', `${featureName}.service.ts`),
  `import { apiRequest } from '@/lib/api/client';
import { ${featureName.replace(/-/g, '_').toUpperCase()}_ENDPOINT } from '../constants/${featureName}.constants';
import type { Create${pascalName}Input } from '../schemas/${featureName}.schema';
import type { ${pascalName}Item } from '../types/${featureName}.types';

export const ${camelName}Service = {
  async list() {
    const response = await apiRequest<${pascalName}Item[]>({
      url: ${featureName.replace(/-/g, '_').toUpperCase()}_ENDPOINT,
      method: 'GET',
    });
    return response.data;
  },

  async create(payload: Create${pascalName}Input) {
    const response = await apiRequest<${pascalName}Item>({
      url: ${featureName.replace(/-/g, '_').toUpperCase()}_ENDPOINT,
      method: 'POST',
      data: payload,
    });
    return response.data;
  },
};
`,
  'utf8',
);

writeFileSync(
  resolve(targetDir, 'hooks', `use${pascalName}.ts`),
  `'use client';

import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib/query/keys';
import { ${camelName}Service } from '../services/${featureName}.service';

const keys = queryKeys.resource('${featureName}');

export function use${pascalName}List() {
  return useQuery({
    queryKey: keys.lists(),
    queryFn: () => ${camelName}Service.list(),
  });
}
`,
  'utf8',
);

writeFileSync(
  resolve(targetDir, 'components', `${pascalName}Summary.tsx`),
  `import type { ${pascalName}Item } from '../types/${featureName}.types';

export function ${pascalName}Summary({ item }: { item: ${pascalName}Item }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <p className="font-medium">{item.name}</p>
      <p className="text-xs text-muted-foreground">{item.id}</p>
    </div>
  );
}
`,
  'utf8',
);

writeFileSync(
  resolve(targetDir, 'tests', `${featureName}.schema.test.ts`),
  `import { describe, expect, it } from 'vitest';
import { create${pascalName}Schema } from '../schemas/${featureName}.schema';

describe('${pascalName} Schema', () => {
  it('validates valid input', () => {
    const result = create${pascalName}Schema.safeParse({ name: 'Sample' });
    expect(result.success).toBe(true);
  });
});
`,
  'utf8',
);

writeFileSync(
  resolve(targetDir, 'index.ts'),
  `export * from './types/${featureName}.types';
export * from './constants/${featureName}.constants';
export * from './schemas/${featureName}.schema';
export * from './services/${featureName}.service';
export * from './hooks/use${pascalName}';
export * from './components/${pascalName}Summary';
`,
  'utf8',
);

console.log(`Feature "${featureName}" generated at src/features/${featureName}`);
