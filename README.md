# Better Auth with Convex Template

A production-ready template for one-off projects featuring [Next.js](https://nextjs.org), [Better Auth](https://better-auth.com), and [Convex](https://convex.dev).

## Features

- **Next.js 16** - React 19 with App Router
- **Better Auth** - Complete authentication with email/password and social providers
- **Convex** - Serverless backend and database
- **shadcn/ui** - Modern UI components (Radix UI + Tailwind CSS v4)
- **Tailwind CSS v4** - Latest styling with CSS variables
- **Biome** - Fast linting and formatting
- **TypeScript** - Type-safe development

## Getting Started

### 1. Clone and Install

```bash
git clone <repo-url>
cd better-auth-with-convex
pnpm install
```

### 2. Environment Setup

Create a `.env.local` file:

```env
# Convex (get these from convex.dev dashboard)
CONVEX_DEPLOYMENT=your-deployment
NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud
NEXT_PUBLIC_CONVEX_SITE_URL=https://your-deployment.convex.site

# Better Auth (generate with: openssl rand -base64 32)
BETTER_AUTH_SECRET=your-secret-key

# Your site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Initialize Convex

```bash
npx convex dev
```

### 4. Start Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── convex/                 # Convex backend
│   ├── betterAuth/        # Better Auth configuration
│   │   ├── auth.ts        # Auth instance & options
│   │   ├── schema.ts      # Database schema
│   │   └── adapter.ts     # Convex adapter
│   └── http.ts            # HTTP routes
├── src/
│   ├── app/               # Next.js app router
│   │   ├── (auth)/        # Auth routes (login/signup)
│   │   └── page.tsx       # Home page
│   ├── components/ui/     # shadcn/ui components
│   ├── features/auth/     # Auth components
│   │   ├── components/
│   │   │   ├── login-form.tsx
│   │   │   ├── signup-form.tsx
│   │   │   ├── user-button.tsx
│   │   │   └── social-links.tsx
│   ├── lib/
│   │   ├── auth-client.ts # Client auth setup
│   │   └── auth-server.ts # Server auth setup
│   └── providers/         # React providers
├── package.json
└── next.config.ts
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm lint` | Run Biome linter |
| `pnpm write` | Fix linting issues |
| `pnpm format` | Format code with Biome |
| `pnpm db:schema:generate` | Generate auth schema |

## Authentication

This template includes:
- Email/password authentication
- Social providers (GitHub, Google ready to configure)
- Session management
- Protected routes
- User profile dropdown

### Adding Social Providers

Edit `convex/betterAuth/auth.ts`:

```typescript
plugins: [
  convex({ authConfig }),
  // Add social providers
  {
    id: "github",
    clientId: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
  }
]
```

## Configuration

### Better Auth Options

Customize auth behavior in `convex/betterAuth/auth.ts`:

```typescript
export const createAuthOptions = (ctx: GenericCtx<DataModel>) => {
  return {
    appName: "Your App Name",
    baseURL: process.env.SITE_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    emailAndPassword: {
      enabled: true,
      // Enable email verification
      requireEmailVerification: true,
    },
    // Add more options...
  };
};
```

### Database Schema

Modify `convex/betterAuth/schema.ts` to add custom fields:

```typescript
user: {
  // ...better-auth fields
  role: f.string(), // Custom field
}
```

## Deployment

### Vercel

1. Push to GitHub
2. Import to Vercel
3. Add environment variables from `.env.local`
4. Deploy

### Convex

```bash
npx convex deploy
```

## Resources

- [Better Auth Docs](https://better-auth.com/docs)
- [Convex Docs](https://docs.convex.dev)
- [Next.js Docs](https://nextjs.org/docs)
- [shadcn/ui](https://ui.shadcn.com)

## License

MIT
