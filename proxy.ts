import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

// Runs before matching pages load and applies the authorized() rules.
export default NextAuth(authConfig).auth;

export const config = {
    // Skip API routes, Next.js internals, and image files
    matcher: ['/((?!api|_next/static|_next/image|.*\\.(?:png|svg|ico)$).*)'],
};