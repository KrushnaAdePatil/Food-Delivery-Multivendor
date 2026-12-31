# Contributing to Annapurna

Thank you for contributing to **Annapurna**!

## Getting Started
1. Install dependencies inside `annapurna/`:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Verify production builds before opening a pull request:
   ```bash
   npm run build
   ```

## Conventions
- Keep components focused, typed with TypeScript, and styled using the Tailwind theme tokens in `app/globals.css`.
- Place reusable UI primitives in `components/` and pure helpers or hooks in `lib/`.
- Write clear, concise commit messages describing what changed and why.
