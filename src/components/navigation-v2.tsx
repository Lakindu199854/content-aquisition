'use client';
import {
  ChevronDown,
  Folder,
  LogOut,
  Plus,
  Settings
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AuthUser } from '@/lib/services/backend-api/operations/components/schemas';

export default function NavigationV2(props: { user?: AuthUser }) {
  const router = useRouter();

  const signOut = async () => {
    try {
      // Add your logout API call here if needed
      // await logoutV1AuthLogoutPost(PrimeAGAppClient, {});
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      localStorage.clear();
      sessionStorage.clear();
      router.push('/');
    }
  };

  const projects = [
    {
      id: 'de-ngc',
      name: 'Germany Legislation NGC',
      href: '/prime/legislation-ngc',
      status: 'active',
    },
    {
      id: 'de-gc',
      name: 'Germany Legislation GC',
      href: '/prime/legislation-gc',
      status: 'active',
    },
    {
      id: 'de-oj',
      name: 'Germany OJ',
      href: '/prime/oj',
      status: 'active',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500';
      case 'inactive':
        return 'bg-gray-400';
      case 'pending':
        return 'bg-yellow-500';
      default:
        return 'bg-blue-500';
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-6">
        
        {/* Left Section - Logo */}
        <div className="flex items-center">
          <Link href="/dashboard" className="flex items-center space-x-2">
            <div className="relative h-10 w-32">
              <Image
                src="/innodata.png"
                alt="Innodata"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center space-x-2">
          
          {/* Projects Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-10 px-3 gap-2"
              >
                <Folder className="h-5 w-5" />
                <span className="text-sm font-medium">Projects</span>
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-72" align="end" sideOffset={8}>
              <DropdownMenuLabel className="flex items-center justify-between py-3">
                <span className="text-sm font-semibold">Your Projects</span>
                <Badge variant="secondary" className="text-xs">
                  {projects.length}
                </Badge>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              
              <div className="max-h-80 overflow-y-auto">
                {projects.length > 0 ? (
                  projects.map((project) => (
                    <DropdownMenuItem 
                      key={project.id}
                      asChild
                    >
                      <Link
                        href={project.href}
                        className="flex items-center justify-between p-3 cursor-pointer"
                      >
                        <div className="flex items-center space-x-3 min-w-0 flex-1">
                          <div className="p-2 bg-muted rounded-lg">
                            <Folder className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium truncate">
                              {project.name}
                            </p>
                          </div>
                        </div>
                        <div className={`h-2 w-2 rounded-full ml-2 ${getStatusColor(project.status)}`} />
                      </Link>
                    </DropdownMenuItem>
                  ))
                ) : (
                  <div className="p-4 text-center text-sm text-muted-foreground">
                    No projects found
                  </div>
                )}
              </div>
              
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard" className="flex items-center space-x-2 p-3 cursor-pointer">
                  <Plus className="h-4 w-4" />
                  <span className="text-sm font-medium">View All Projects</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Profile */}
          {props.user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-10 px-3 gap-2 rounded-full"
                >
                  <span className="text-sm font-medium hidden md:inline-block">
                    {props.user.username}
                  </span>
                  <Avatar className="h-8 w-8">
                    <AvatarImage 
                      src={props.user.avatar} 
                      alt={props.user.username}
                    />
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
                      {props.user.username.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64" align="end" sideOffset={8}>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex items-center space-x-3 p-2">
                    <Avatar className="h-12 w-12">
                      <AvatarImage 
                        src={props.user.avatar} 
                        alt={props.user.username}
                      />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {props.user.username.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold">
                        {props.user.username}
                      </div>
                      <div className="truncate text-xs text-muted-foreground">
                        {props.user.email}
                      </div>
                    </div>
                  </div>
                </DropdownMenuLabel>
                
                <DropdownMenuSeparator />
                
                <DropdownMenuGroup>
                  <DropdownMenuItem asChild>
                    <Link 
                      href="/dashboard/profile" 
                      className="flex w-full items-center space-x-2 px-3 py-2 cursor-pointer"
                    >
                      <Settings className="h-4 w-4" />
                      <span>Profile Settings</span>
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                
                <DropdownMenuSeparator />
                
                <DropdownMenuItem 
                  onClick={signOut}
                  className="flex w-full items-center space-x-2 px-3 py-2 text-destructive focus:text-destructive cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button variant="default" size="sm" asChild className="ml-2">
              <Link href="/login">Sign In</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}