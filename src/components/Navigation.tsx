'use client';
import Link from 'next/link';

import { FaBell, FaChevronRight, FaCog, FaHome, FaSignOutAlt, FaUserCircle } from 'react-icons/fa';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { useSidebarContext } from '@/contexts/sidebar-context';
// import { signOut } from 'next-auth/react';
import { usePathname, useRouter } from 'next/navigation';
import { IoMdMenu } from 'react-icons/io';

interface NavigationProps {
  routeName: string;
}

export default function Navigation(props: NavigationProps) {
  const pathname = usePathname();
  const sidebarContext = useSidebarContext();
  const router = useRouter();

  const signOut = () => {
    // Clear all stored authentication data
    localStorage.clear();
    sessionStorage.clear();

    // Redirect to home page which will trigger OAuth flow
    router.push('/');
  };

  return (
    <div className="flex flex-wrap justify-between items-center">
      <div>
        <span className="dark:text-dark-text text-light-text inline-flex gap-4 items-center">
          <div className="py-2 px-3 dark:bg-darkbg-4 bg-gray-200 dark:text-dark-text text-light-text flex gap-6 rounded-xl cursor-pointer">
            <IoMdMenu className="text-xl" onClick={sidebarContext.toggleSidebar} />
          </div>

          <FaHome className="text-xl" />
          <FaChevronRight className="text-md" />
          <h3 className="text-xl font-semibold">{props.routeName}</h3>
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="py-3 px-6 dark:bg-darkbg-4 bg-gray-200 dark:text-dark-text text-light-text flex gap-6 rounded-xl">
          <Link href={'/dashboard/profile'}>
            <FaUserCircle />
          </Link>
          <Link href="/dashboard/settings">
            <FaCog className={`${pathname && pathname.includes('/settings') && 'text-blueaccent'}`} />
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="hover:cursor-pointer">
                <FaBell />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>🟢 Execution Successful</DropdownMenuItem>
                <DropdownMenuItem>🟢 Execution Successful</DropdownMenuItem>
                <DropdownMenuItem>🔴 Execution Failed</DropdownMenuItem>
                <DropdownMenuItem>🔴 API Keys Dont Match</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem>View All Notifications</DropdownMenuItem>
              <DropdownMenuItem>Mark as Read</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <button onClick={signOut}>
            <FaSignOutAlt />
          </button>
        </div>
      </div>
    </div>
  );
}
