import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { authConfig } from './auth.config';
import { getUserByEmail } from '@/lib/users-db';

export const { auth, signIn, signOut } = NextAuth({
    ...authConfig,
    providers: [
        Credentials({
            async authorize(credentials) {
                // 1. Check the form values have the right shape
                const parsed = z
                    .object({ email: z.email(), password: z.string().min(6) })
                    .safeParse(credentials);
                if (!parsed.success) return null;

                // 2. Find the user by email
                const { email, password } = parsed.data;
                const user = await getUserByEmail(email);
                if (!user) return null;

                // 3. Compare the typed password with the stored hash
                const passwordsMatch = await bcrypt.compare(password, user.password_hash);
                if (!passwordsMatch) return null;

                // 4. Success: only safe fields go into the session (never the hash)
                return { id: String(user.id), name: user.name, email: user.email };
            },
        }),
    ],
});