import { neon } from '@neondatabase/serverless';

// Same database as the meetings (DATABASE_URL from .env.local or Vercel).
const sql = neon(process.env.DATABASE_URL!);

export interface User {
    id: number;
    name: string;
    email: string;
    password_hash: string;
}

// Find one user by email. Returns null if no user has that email.
export async function getUserByEmail(email: string): Promise<User | null> {
    const rows = await sql`
        SELECT id, name, email, password_hash
        FROM users
        WHERE email = ${email.toLowerCase()}
    `;
    return (rows[0] as unknown as User) ?? null;
}