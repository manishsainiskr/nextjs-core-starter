# Feature Development

Generate a new self-contained feature module using:

```bash
npm run generate:feature -- product
```

This creates `src/features/product/` with:

- `components/`
- `hooks/`
- `services/`
- `schemas/`
- `types/`
- `constants/`
- `tests/`
- `index.ts`

Feature names must be lowercase kebab-case. The generator blocks directory traversal and refuses to overwrite existing features.
