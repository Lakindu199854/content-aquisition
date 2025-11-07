// src/app/auth/login/page.tsx
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { signIn } from 'next-auth/react';
import { useState } from 'react';

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // We'll make this function take an email
  const handleLogin = async (email: string) => {
    setIsLoading(email); // Set loading state to the user we're trying
    setError(null);
    
    const result = await signIn('credentials', {
      email: email,
      redirect: false, // We'll handle the redirect
    });

    if (result?.ok && !result.error) {
      window.location.href = '/dashboard';
    } else {
      console.error(result?.error);
      setError(`Login as ${email} failed.`);
      setIsLoading(null);
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl text-center">
          Mock Login
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Button
            onClick={() => handleLogin('admin@app.com')}
            disabled={!!isLoading}
            className="w-full"
          >
            {isLoading === 'admin@app.com' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Login as Admin
          </Button>
          
          <Button
            onClick={() => handleLogin('manager@app.com')}
            disabled={!!isLoading}
            variant="secondary"
            className="w-full"
          >
            {isLoading === 'manager@app.com' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Login as Manager (Regular User)
          </Button>

          {error && (
            <p className="text-center text-sm text-red-600">{error}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}