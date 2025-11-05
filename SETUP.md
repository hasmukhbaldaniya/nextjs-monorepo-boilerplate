# Setup Guide

This guide will help you set up the Next.js Monorepo Boilerplate for development.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** v18 or higher ([Download](https://nodejs.org/))
- **PNPM** v9 or higher ([Install Guide](https://pnpm.io/installation))
- **Git** ([Download](https://git-scm.com/downloads))

### Installing PNPM

```bash
# Using npm
npm install -g pnpm

# Using Homebrew (macOS)
brew install pnpm

# Using Volta
volta install pnpm
```

## Initial Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd nextjs-monorepo-boilerplate
```

### 2. Install Dependencies

```bash
pnpm install
```

This will install all dependencies for all apps and packages in the monorepo.

### 3. Set Up Environment Variables

Each app needs its own environment configuration.

#### Admin App

```bash
cd apps/admin
cp .env.example .env.local
```

Edit `apps/admin/.env.local`:

```env
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3001
NEXT_PUBLIC_APP_NAME=Admin Dashboard
NEXT_PUBLIC_API_URL=http://localhost:4000/api
API_SECRET_KEY=your-secret-key-here
```

#### Web App

```bash
cd apps/web
cp .env.example .env.local
```

Edit `apps/web/.env.local`:

```env
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=My App
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

### 4. Start Development Servers

From the root directory:

```bash
# Start all apps
pnpm dev

# Or start specific app
pnpm dev --filter=admin
pnpm dev --filter=web
```

Your apps will be available at:
- **Web**: http://localhost:3000
- **Admin**: http://localhost:3001

## Development Workflow

### Running Commands

```bash
# Run a command in all workspaces
pnpm <command>

# Run a command in a specific app
pnpm --filter=admin <command>
pnpm --filter=web <command>

# Run a command in the UI package
pnpm --filter=@repo/ui <command>
```

### Adding Dependencies

```bash
# Add dependency to a specific app
pnpm --filter=admin add <package-name>
pnpm --filter=web add <package-name>

# Add dependency to shared UI package
pnpm --filter=@repo/ui add <package-name>

# Add dev dependency
pnpm --filter=admin add -D <package-name>

# Add dependency to root (workspace-wide)
pnpm add -w <package-name>
```

### Building for Production

```bash
# Build all apps
pnpm build

# Build specific app
pnpm build --filter=admin
```

### Type Checking

```bash
# Check types in all apps
pnpm check-types

# Check types in specific app
pnpm --filter=admin check-types
```

### Linting

```bash
# Lint all apps
pnpm lint

# Lint specific app
pnpm --filter=admin lint

# Auto-fix linting issues
pnpm lint --fix
```

### Formatting

```bash
# Format all files
pnpm format

# Check formatting without changing files
pnpm prettier --check "**/*.{ts,tsx,md,json}"
```

## Project Structure Explained

```
├── apps/                      # Application packages
│   ├── admin/                # Admin dashboard
│   └── web/                  # Client-facing app
├── packages/                  # Shared packages
│   ├── ui/                   # Shared UI components
│   ├── typescript-config/    # Shared TS configs
│   └── eslint-config/        # Shared ESLint configs
├── .vscode/                   # VS Code settings
├── turbo.json                # Turborepo configuration
├── pnpm-workspace.yaml       # PNPM workspace definition
└── package.json              # Root package.json
```

## Common Tasks

### Creating a New Component in UI Package

```bash
cd packages/ui/src/components

# Create component directory
mkdir MyComponent

# Create component files
touch MyComponent/MyComponent.tsx
touch MyComponent/index.ts
```

```tsx
// MyComponent.tsx
'use client';

import styled from 'styled-components';

export interface MyComponentProps {
  title: string;
}

const StyledComponent = styled.div`
  padding: 1rem;
`;

export const MyComponent = ({ title }: MyComponentProps) => {
  return <StyledComponent>{title}</StyledComponent>;
};
```

```ts
// index.ts
export { MyComponent } from './MyComponent';
export type { MyComponentProps } from './MyComponent';
```

Update `packages/ui/src/index.ts`:

```ts
export * from './components/MyComponent';
```

### Creating a New Page

```bash
cd apps/web/src/app

# Create a new route
mkdir my-page
touch my-page/page.tsx
```

```tsx
// page.tsx
import { Container, Typography } from '@mui/material';

export default function MyPage() {
  return (
    <Container>
      <Typography variant="h1">My Page</Typography>
    </Container>
  );
}
```

### Adding Environment Variables

1. Add to `.env.example`
2. Add to `src/lib/env.ts` schema
3. Copy to `.env.local` and set value
4. Restart dev server

## Git Workflow

### Commit Messages

This project uses Conventional Commits:

```bash
git commit -m "feat: add new feature"
git commit -m "fix: resolve bug in navigation"
git commit -m "docs: update setup guide"
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Test additions or updates
- `chore`: Maintenance tasks

### Pre-commit Hooks

Husky is configured to run:
1. ESLint on staged files
2. Prettier formatting
3. Commitlint for commit message format

## Docker Development

### Building Docker Images

```bash
# Build web app
docker build --build-arg APP=web -t web-app .

# Build admin app
docker build --build-arg APP=admin -t admin-app .
```

### Running with Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

## Troubleshooting

### PNPM Issues

```bash
# Clear PNPM cache
pnpm store prune

# Remove and reinstall
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install
```

### Build Cache Issues

```bash
# Clear Turbo cache
pnpm turbo clean

# Clear Next.js cache
rm -rf apps/admin/.next
rm -rf apps/web/.next

# Rebuild
pnpm build
```

### Type Errors

```bash
# Regenerate TypeScript declarations
pnpm check-types

# If using VS Code, reload window
# Cmd/Ctrl + Shift + P > "Developer: Reload Window"
```

### Port Already in Use

If ports 3000 or 3001 are in use:

```bash
# Find process using port
lsof -ti:3000
lsof -ti:3001

# Kill the process
kill -9 <PID>

# Or change port in package.json scripts
"dev": "next dev --port 3002"
```

## Environment-Specific Configuration

### Development

- Hot Module Replacement enabled
- React Query Devtools visible
- Source maps enabled
- No optimization

### Production

- Code minification
- Tree shaking
- Image optimization
- Static optimization where possible

### Building for Production

```bash
# Build for production
pnpm build

# Test production build locally
pnpm start
```

## Next Steps

1. ✅ Set up your API endpoints
2. ✅ Customize the theme in `packages/ui/src/theme`
3. ✅ Add your authentication logic
4. ✅ Configure monitoring (Sentry, DataDog, etc.)
5. ✅ Set up CI/CD pipeline
6. ✅ Configure deployment (Vercel, Railway, etc.)

## Additional Resources

- [Turborepo Handbook](https://turbo.build/repo/docs/handbook)
- [PNPM Workspace Guide](https://pnpm.io/workspaces)
- [Next.js Documentation](https://nextjs.org/docs)
- [Material-UI Guides](https://mui.com/material-ui/getting-started/)

## Getting Help

- Check the [README.md](./README.md) for feature overview
- Review existing code in the boilerplate
- Open an issue on GitHub
- Check Next.js discussions

---

Happy coding! 🚀

