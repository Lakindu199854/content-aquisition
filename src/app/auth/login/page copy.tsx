'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/auth-context';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { loginAction } from '../actions';

const loginSchema = z.object({
  username: z.string({ required_error: 'Username is required' }),
  password: z.string().min(1, { message: 'Password is required' }),
});

export type Credentials = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { refreshUser, isAuthenticated } = useAuth();

  // Get development environment variables
  const isDevMode = process.env.NODE_ENV === 'development';
  const enableDevLogin = process.env.NEXT_PUBLIC_ENABLE_DEV_LOGIN === 'true';

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Credentials>({
    resolver: zodResolver(loginSchema),
  });

  // Redirect to dashboard if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const onSubmit = async (creds: Credentials) => {
    try {
      const res = await loginAction(creds);

      if (res.success) {
        // Store user info for future reference
        localStorage.setItem(
          'user_info',
          JSON.stringify({
            user_id: res.user_id,
            username: res.username,
          }),
        );

        // Store credentials for potential auto-login feature
        localStorage.setItem('credentials', JSON.stringify(creds));

        // Refresh user info in the auth context
        await refreshUser();

        console.log('✅ Login successful:', res.username);
        // Navigate to dashboard
        router.push('/dashboard');
      } else {
        const errorMessage = res.detail || 'Invalid username or password';
        setError('root', {
          type: 'manual',
          message: errorMessage,
        });
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('root', {
        type: 'manual',
        message: 'An error occurred during login. Please try again.',
      });
    }
  };

  const handleDevLogin = async () => {
    console.log('🚀 Dev login triggered');
    const devUsername = process.env.NEXT_PUBLIC_DEV_USERNAME || 'demo_user';
    const devPassword = process.env.NEXT_PUBLIC_DEV_PASSWORD || 'demo_password';

    console.log('🚀 Using dev credentials:', { username: devUsername, password: '***' });

    setValue('username', devUsername);
    setValue('password', devPassword);

    // Submit the form with dev credentials
    await handleSubmit(onSubmit)();
  };

  return (
    <div className="min-h-screen w-full bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header with Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Image src="/innodata.png" width="80" height="80" alt="Innodata Logo" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Prime 2.0</h1>
          <p className="text-gray-500 mt-2">Content Acquisition Platform</p>
        </div>

        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-xl text-gray-900">Welcome Back</CardTitle>
            <CardDescription className="text-gray-500">Sign in to access your dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {errors.root && (
                <div className="p-3 text-sm text-red-700 bg-red-50 rounded-md border border-red-200">
                  {errors.root.message}
                </div>
              )}

              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                  Username
                </label>
                <Input
                  {...register('username', { required: true })}
                  id="username"
                  placeholder="Enter your username"
                  className="bg-white border-gray-300 text-gray-900"
                  disabled={isSubmitting}
                />
                {errors.username && <p className="text-sm text-red-600 mt-1">{errors.username.message}</p>}
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <Input
                  {...register('password', { required: true })}
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  className="bg-white border-gray-300 text-gray-900"
                  disabled={isSubmitting}
                />
                {errors.password && <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>}
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white" disabled={isSubmitting}>
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </Button>

              {/* Development bypass button - only show in development mode */}
              {isDevMode && enableDevLogin && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full bg-amber-50 border-amber-300 text-amber-700 hover:bg-amber-100"
                    onClick={handleDevLogin}
                    disabled={isSubmitting}
                  >
                    🚀 Quick Dev Login
                  </Button>
                  <p className="text-xs text-gray-500 text-center mt-2">Development mode only</p>
                </div>
              )}
            </form>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <p className="text-sm text-gray-400">Need help? Contact your system administrator</p>
        </div>
      </div>
    </div>
  );
}
