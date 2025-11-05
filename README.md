# Next.js Monorepo Boilerplate

A production-ready Next.js monorepo boilerplate with Material-UI and Styled Components, featuring all the best practices and missing features commonly overlooked in Next.js applications.

## 🌟 Features

### ✅ **All Next.js Best Practices Included**

- ✅ **Error Boundaries** - Graceful error handling with `error.tsx` files
- ✅ **SEO Optimized** - Metadata, sitemap, robots.txt, Open Graph images
- ✅ **Security Headers** - CSP, HSTS, X-Frame-Options, and more
- ✅ **Environment Validation** - Type-safe environment variables with Zod
- ✅ **Instrumentation** - Built-in monitoring and observability hooks
- ✅ **Loading States** - Proper `loading.tsx` files for better UX
- ✅ **404 Pages** - Custom not-found pages
- ✅ **Image Optimization** - Configured for AVIF and WebP
- ✅ **React Strict Mode** - Enabled for better error detection
- ✅ **PWA Support** - Manifest files for progressive web app capabilities
- ✅ **Security by Default** - Comprehensive security headers configuration

### 🎨 **UI & Styling**

- Material-UI v6 with App Router support
- Styled Components for flexible styling
- Responsive design out of the box
- Custom theme configuration
- Global styles and CSS baseline

### 🏗️ **Architecture**

- Turborepo for efficient monorepo management
- PNPM workspace for fast, disk-space-efficient installs
- Shared UI component library
- TypeScript configuration packages
- ESLint configuration packages
- Centralized dependency management with catalog

### 🚀 **Developer Experience**

- Hot Module Replacement (HMR)
- TypeScript strict mode
- ESLint with Next.js rules
- Prettier code formatting
- Husky for Git hooks
- Commitlint for conventional commits
- lint-staged for pre-commit checks

### 📦 **Data Fetching & State**

- TanStack Query (React Query) v5
- Zustand for client state management
- React Hook Form with Zod validation
- Axios for HTTP requests

## 📁 Project Structure

```
nextjs-monorepo-boilerplate/
├── apps/
│   ├── admin/                 # Admin dashboard app (port 3001)
│   │   ├── src/
│   │   │   ├── app/          # App router pages
│   │   │   │   ├── error.tsx        # Error boundary
│   │   │   │   ├── loading.tsx      # Loading state
│   │   │   │   ├── not-found.tsx    # 404 page
│   │   │   │   ├── sitemap.ts       # SEO sitemap
│   │   │   │   ├── robots.ts        # SEO robots
│   │   │   │   ├── manifest.ts      # PWA manifest
│   │   │   │   └── opengraph-image.tsx
│   │   │   ├── lib/          # Utilities
│   │   │   │   └── env.ts           # Environment validation
│   │   │   └── instrumentation.ts   # Monitoring
│   │   ├── next.config.ts    # Next.js config with security headers
│   │   └── package.json
│   │
│   └── web/                   # Client-facing app (port 3000)
│       └── (same structure as admin)
│
├── packages/
│   ├── ui/                    # Shared UI components
│   │   └── src/
│   │       ├── components/   # React components
│   │       │   ├── Button/
│   │       │   ├── Card/
│   │       │   ├── ErrorBoundary/
│   │       │   └── Loading/
│   │       ├── theme/        # MUI theme
│   │       ├── hooks/        # Custom hooks
│   │       └── utils/        # Utilities
│   │
│   ├── typescript-config/     # Shared TypeScript configs
│   │   ├── base.json
│   │   └── nextjs.json
│   │
│   └── eslint-config/         # Shared ESLint configs
│       ├── base.js
│       └── next.js
│
├── .gitignore
├── .prettierrc
├── commitlint.config.js
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- PNPM >= 9.0.0

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd nextjs-monorepo-boilerplate

# Install dependencies
pnpm install

# Set up environment variables
cp apps/admin/.env.example apps/admin/.env.local
cp apps/web/.env.example apps/web/.env.local

# Start development servers
pnpm dev
```

This will start:
- Admin app on http://localhost:3001
- Web app on http://localhost:3000

## 📝 Available Scripts

```bash
# Development
pnpm dev           # Start all apps in development mode
pnpm dev --filter=admin  # Start only admin app
pnpm dev --filter=web    # Start only web app

# Build
pnpm build         # Build all apps
pnpm build --filter=admin  # Build only admin app

# Linting & Type Checking
pnpm lint          # Lint all apps
pnpm check-types   # Type check all apps
pnpm format        # Format code with Prettier

# Clean
pnpm clean         # Remove node_modules and build artifacts
```

## 🔧 Configuration

### Environment Variables

Each app has its own `.env.example` file. Copy it to `.env.local` and configure:

```env
# apps/admin/.env.local or apps/web/.env.local
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3001
NEXT_PUBLIC_APP_NAME=Admin Dashboard
NEXT_PUBLIC_API_URL=http://localhost:4000/api
API_SECRET_KEY=your-secret-key
```

**Environment variables are validated at runtime** using Zod schemas in `src/lib/env.ts`.

### Security Headers

Security headers are configured in `next.config.ts`:

- Strict-Transport-Security (HSTS)
- X-Frame-Options
- X-Content-Type-Options
- Content-Security-Policy (in middleware)
- X-XSS-Protection
- Referrer-Policy
- Permissions-Policy

### Theme Customization

Modify the theme in `packages/ui/src/theme/index.ts`:

```typescript
export const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // Customize your primary color
    },
    // ... more theme options
  },
});
```

## 📦 Adding New Apps

```bash
# Create new app directory
mkdir -p apps/new-app

# Copy package.json from existing app
cp apps/admin/package.json apps/new-app/

# Update app name and port
# Edit apps/new-app/package.json

# Install dependencies
pnpm install
```

## 🧩 Adding New Packages

```bash
# Create new package
mkdir -p packages/new-package

# Create package.json
# Add package to pnpm-workspace.yaml

# Install dependencies
pnpm install
```

## 🐳 Docker Support

Both apps are configured with `output: 'standalone'` for optimal Docker builds.

```dockerfile
# Example Dockerfile
FROM node:22-alpine AS base
# ... (see Dockerfile for full configuration)
```

Build and run:

```bash
docker build -t my-app .
docker run -p 3000:3000 my-app
```

## 🎯 Key Features Explained

### Error Boundaries

Each app has error boundaries at multiple levels:
- Root level (`app/error.tsx`)
- Layout level (via ErrorBoundary component)
- Component level (ErrorBoundary from @repo/ui)

### Environment Validation

Environment variables are validated using Zod:
- Server-side: All variables validated
- Client-side: Only NEXT_PUBLIC_* variables validated
- Type-safe access via `env` object

### Instrumentation

The `instrumentation.ts` file allows you to:
- Initialize monitoring tools (Sentry, DataDog, etc.)
- Set up OpenTelemetry
- Track errors and performance

### SEO Files

Every app includes:
- `sitemap.ts` - Dynamic sitemap generation
- `robots.ts` - Search engine crawling rules
- `manifest.ts` - PWA manifest
- `opengraph-image.tsx` - Social media preview images

## 🔒 Security Best Practices

1. **Security Headers** - All configured in next.config.ts
2. **Environment Variables** - Validated and type-safe
3. **CSP** - Content Security Policy in middleware
4. **HTTPS Only** - HSTS header enforces HTTPS
5. **No Powered By** - X-Powered-By header removed

## 🧪 Testing

```bash
# Add your testing commands here
pnpm test
```

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Material-UI Documentation](https://mui.com/)
- [Styled Components Documentation](https://styled-components.com/)
- [TanStack Query Documentation](https://tanstack.com/query)
- [Turborepo Documentation](https://turbo.build/repo/docs)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Commit Convention

This project uses [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `perf:` - Performance improvements
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

## 📄 License

MIT License - feel free to use this boilerplate for your projects!

## 🙏 Acknowledgments

Built with modern best practices and inspired by the Next.js community.

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Happy coding! 🚀**

