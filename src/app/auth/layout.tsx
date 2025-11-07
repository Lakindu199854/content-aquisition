// src/app/auth/layout.tsx
import { ReactNode } from 'react';

export default function AuthLayout(props: { children: ReactNode }) {
  return (
    // We've changed 'h-screen' to 'min-h-screen' to fill the full page
    <main className="container flex justify-center items-center min-h-screen bg-gray-100">
      <div className="max-w-sm w-full">{props.children}</div>
    </main>
  );
}