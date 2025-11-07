'use client';

import {
    AlertCircle,
    BarChart3,
    Calendar,
    FileText,
    LayoutDashboard,
    Shield,
    Users
} from 'lucide-react';
import { useSession } from 'next-auth/react'; // 2. Import 'useSession'
import * as React from 'react';

import { NavMain, NavMainItem } from '@/components/nav-main';
import { NavProjects } from '@/components/nav-projects';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { AuthUser } from '@/lib/services/backend-api/operations/components/schemas';
import { routes } from '@/routes';
import Link from 'next/link';
import { NavSecondary } from './nav-secondary';

// Default project ID for navigation
const baseProject = 'legislation-gc';

// Other navigation data
const otherNavData = {
  navSecondary: [],
  projects: [],
};

export function AppSidebar(props: React.ComponentProps<typeof Sidebar> & { userInfo: AuthUser; projectId?: string }) {
  const { userInfo, projectId, ...restProps } = props;

  // 3. Get the user's session and create the permission checker
  const { data: session } = useSession();
  const hasPermission = (permissionCode: string): boolean => {
    return session?.user?.permissions?.includes(permissionCode) ?? false;
  };

  // 4. Create a new, dynamic list of nav items using current projectId or fallback
  const currentProjectId = projectId || baseProject;
  
  const navMain: NavMainItem[] = [
    {
      title: 'Project Dashboard',
      url: routes.projectDashboard(currentProjectId),
      icon: LayoutDashboard,
      isActive: false,
    },
    {
      title: 'Acquisition Summary',
      url: routes.projectAcquisitionSummary(currentProjectId),
      icon: BarChart3,
      isActive: false,
    },
    {
      title: 'Acquisition Documents',
      url: routes.projectAcquisitionDocs(currentProjectId),
      icon: FileText,
      isActive: false,
    },
    {
      title: 'Script Schedule',
      icon: Calendar,
      isActive: false,
      items: [
        {
          title: 'New Script Schedule',
          url: routes.projectScriptScheduleNew(currentProjectId),
        },
        {
          title: 'Script Schedule List',
          url: routes.projectScriptSchedule(currentProjectId),
        },
      ],
    },
    
    {
      title: 'Failed Scripts',
      url: routes.projectFailedScripts(currentProjectId),
      icon: AlertCircle,
      isActive: false,
    },
    {
      title: 'Permission',
      url: routes.permission,
      icon: Shield,
      isActive: false,
    },
  ];

  // 5. Conditionally add the new link
  if (hasPermission('admin:users:manage')) {
    // If we're inside a project, navigate to the project-scoped users page.
    const usersUrl = projectId ? `/projects/${projectId}/users` : '/manageusers';

    navMain.push({
      title: 'User Management',
      url: usersUrl,
      icon: Users,
      isActive: false,
    });
  }

  return (
    <Sidebar variant="inset" {...restProps}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold text-gray-900">Prime 2.0</span>
                  <span className="truncate text-xs text-gray-600">Content Acquisition Platform</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {/* 6. Pass the new dynamic list to NavMain */}
        <NavMain items={navMain} />
        {otherNavData.projects.length > 0 && <NavProjects projects={otherNavData.projects} />}
        {otherNavData.navSecondary.length > 0 && <NavSecondary items={otherNavData.navSecondary} className="mt-auto" />}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={props.userInfo} />
      </SidebarFooter>
    </Sidebar>
  );
}