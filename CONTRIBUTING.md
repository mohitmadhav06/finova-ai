# Contributing to FINOVA AI

Thank you for your interest in contributing to **FINOVA AI**! Follow these steps to keep the repository clean and consistent.

## Development Workflow

1. **Fork** the repository and clone your fork locally.
2. **Create a branch** from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. **Install dependencies & run locally**:
   ```bash
   npm install
   npm run dev
   ```
4. **Verify TypeScript & production build** before opening a PR:
   ```bash
   npm run build
   ```
5. **Commit with a clear message** (e.g., `feat:`, `fix:`, `docs:`, `refactor:`).
6. **Open a Pull Request** using the provided PR template.

## Code Guidelines

- Keep TypeScript types strict and place shared interfaces under `src/types/`.
- Keep deterministic financial math inside `src/services/` (avoid mixing heavy calculations directly in JSX).
- Reuse shared UI primitives from `src/components/shared/` (`Card`, `Button`, `Badge`, `Modal`, `Drawer`).
- Ensure any new report or AI calculation stays transparent and auditable.
