// src/components/users/UsersSettingsNav.tsx
'use client';

import { Button } from '@/components/ui/button';
import {
    BarChart2,
    ClipboardList,
    Settings, // Icon for CA Summary
    Upload,
    Users,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// The new list of links you requested
const navLinks = [
  {
    name: 'Users',
    href: '/users', // This points to your existing user list page
    icon: Users,
  },
  {
    name: 'Settings',
    href: '/users/settings',
    icon: Settings,
  },
  {
    name: 'Audit Log',
    href: '/users/audit-log',
    icon: ClipboardList,
  },
  {
    name: 'CA Summary',
    href: '/users/ca-summary',
    icon: BarChart2,
  },
  {
    name: 'Upload Zone',
    href: '/users/upload-zone',
    icon: Upload,
  },
];

export function UsersSettingsNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col space-y-1">
      {navLinks.map((link) => (
        <Button
          key={link.name}
          asChild
          variant={pathname === link.href ? 'secondary' : 'ghost'}
          className="justify-start"
        >
          <Link href={link.href}>
            <link.icon className="mr-2 h-4 w-4" />
            {link.name}
          </Link>
        </Button>
      ))}
    </nav>
  );
}