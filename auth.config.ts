import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
    pages: {
        signIn: '/login', // use our own login page instead of the Auth.js default
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const { pathname } = nextUrl;

            // Bishopric-only pages: /meetings/new and /meetings/[id]/edit
            const isAdminPage =
                pathname === '/meetings/new' ||
                (pathname.startsWith('/meetings/') && pathname.endsWith('/edit'));

            if (isAdminPage) {
                return isLoggedIn; // false → redirect to /login
            }

            // Already signed in? Skip the login page and go to the meetings list.
            if (isLoggedIn && pathname === '/login') {
                return Response.redirect(new URL('/meetings', nextUrl));
            }

            return true; // every other page is public
        },
    },
    providers: [], // the Credentials provider is added in auth.ts
} satisfies NextAuthConfig;