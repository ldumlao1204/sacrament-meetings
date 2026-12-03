'use client';

import { useActionState } from 'react';
import { authenticate } from '@/lib/actions';

const labelClass = 'block font-semibold text-gray-800';
const inputClass =
    'mt-1 block w-full rounded-md border border-gray-500 bg-white px-3 py-2 text-gray-900 ' +
    'focus:outline-2 focus:outline-offset-2 focus:outline-primary';

export default function LoginForm() {
    const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

    return (
        <form action={formAction} className="space-y-5">
            {/* After a successful sign-in, go to the meetings list */}
            <input type="hidden" name="redirectTo" value="/meetings" />

            <div>
                <label htmlFor="email" className={labelClass}>Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className={inputClass}
                />
            </div>

            <div>
                <label htmlFor="password" className={labelClass}>Password</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    minLength={6}
                    required
                    className={inputClass}
                />
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="w-full px-5 py-2 rounded-md bg-primary text-white font-semibold hover:bg-primary/90 focus:outline-2 focus:outline-offset-2 focus:outline-primary disabled:opacity-60 disabled:cursor-wait"
            >
                {isPending ? 'Signing in...' : 'Sign In'}
            </button>

            <div aria-live="polite" aria-atomic="true">
                {errorMessage && (
                    <p className="rounded-md border-2 border-red-700 bg-red-50 px-4 py-3 font-semibold text-red-800">
                        {errorMessage}
                    </p>
                )}
            </div>
        </form>
    );
}