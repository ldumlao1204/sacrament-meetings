import type { Metadata } from 'next';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
    title: 'Bishopric Sign In',
    description: 'Sign in to manage the sacrament meeting schedule.',
    robots: { index: false, follow: false },
};

export default function LoginPage() {
    return (
        <div className="mx-auto w-full max-w-sm space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-primary">Bishopric Sign In</h1>
                <p className="mt-2 text-gray-700">
                    Sign in to add, edit, and delete sacrament meetings.
                </p>
            </div>
            <LoginForm />
        </div>
    );
}