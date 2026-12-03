import type { Metadata } from 'next';
import SignOutButton from '@/components/SignOutButton';

export const metadata: Metadata = {
    robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-200">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-accent">
                        Leader Tools
                    </p>
                    <p className="text-sm text-gray-600">Signed in as a member of the bishopric.</p>
                </div>
                <SignOutButton />
            </div>
            {children}
        </div>
    );
}