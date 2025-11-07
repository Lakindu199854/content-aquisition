'use client';

import { Providers } from '@/providers';
import { ReactNode, useEffect, useState } from 'react';
import Loader from './Loader';

export default function LayoutWithLoader({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return <Providers>{loading ? <Loader /> : children}</Providers>;
}
