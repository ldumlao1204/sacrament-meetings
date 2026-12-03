import { signOut } from '@/auth';

export default function SignOutButton() {
    return (
        <form
            action={async () => {
                'use server';
                await signOut({ redirectTo: '/meetings' });
            }}
        >
            <button
                type="submit"
                className="px-4 py-2 rounded-md border-2 border-primary text-primary font-semibold hover:bg-primary-light focus:outline-2 focus:outline-offset-2 focus:outline-primary"
            >
                Sign Out
            </button>
        </form>
    );
}