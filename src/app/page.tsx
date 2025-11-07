'use client';

import Loader from '@/components/Loader';
import { Button } from '@/components/ui/button';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function RootPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    if (status === 'loading') {
      return; // Still loading
    }
    
    if (session) {
      console.log('Authenticated user:', session.user);
      router.push('/dashboard');
      return;
    }
    
    // Not authenticated, show landing page
    setCheckingSession(false);
  }, [session, status, router]);

  if (checkingSession) {
    return <Loader />;
  }

  return (
    <div className="relative w-full min-h-screen grid grid-cols-3 bg-gray-50">
      {/* Left section */}
      <div className="col-span-2 h-full flex-col p-10 bg-white flex justify-between border-r border-gray-200">
        <div className="flex gap-2 items-center text-lg font-medium text-gray-900">
          <Image src="/innodata.png" width={80} height={80} alt="Innodata Logo" />
          Content Acquisition Platform
        </div>

        <div className="gap-4 flex w-full flex-col justify-center items-center">
          <Link href="/auth/login">
            <Button className="self-center bg-blue-600 hover:bg-blue-700 text-white" size="lg">
              Access Dashboard
            </Button>
          </Link>

          <p className="text-center text-sm text-gray-600">
            By clicking continue, you agree to our{' '}
            <Link href="/legal/terms" className="underline underline-offset-4 hover:text-blue-600">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/legal/privacy" className="underline underline-offset-4 hover:text-blue-600">
              Privacy Policy
            </Link>
            .
          </p>
        </div>

        <p className="text-lg max-w-screen-md text-gray-700">
          Advanced content acquisition and crawler management platform. Monitor, analyze, and optimize your data
          collection operations with enterprise-grade tools and real-time insights.
        </p>
      </div>

      {/* Right section */}
      <div className="relative bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-indigo-600/20"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Data Intelligence</h2>
            <p className="text-gray-600 max-w-md">
              Harness the power of automated content acquisition with our enterprise crawler management system.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
