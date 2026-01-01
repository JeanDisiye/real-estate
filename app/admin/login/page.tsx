'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function LoginForm() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error') || '';
  const from = searchParams.get('from') || '/admin/properties/new';

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-md rounded p-6 w-full max-w-sm border border-gray-200">
        <h1 className="text-xl font-bold mb-4 text-center">Admin Login</h1>
        
        {error && (
          <p className="mb-3 text-sm text-red-600 text-center bg-red-50 p-2 rounded">
            {error}
          </p>
        )}

        <form
          method="POST"
          action={`/api/login?from=${encodeURIComponent(from)}`}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              required
              className="border border-gray-300 rounded w-full p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter password"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded transition-colors"
          >
            Log in
          </button>
        </form>
      </div>
    </main>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="flex justify-center items-center min-h-screen">Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}