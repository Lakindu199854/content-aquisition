'use client';

import { AddProjectModal } from '@/components/project/add-project-modal';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useListProjectsApiV1ProjectsGet } from '@/lib/services/backend-api/react-query/use-list-projects-api-v1-projects-get';
import { PrimeAGAppClient } from '@/lib/transports/http';
import { routes } from '@/routes';
import { ArrowRight, Folder, Loader2, Plus, Users } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

// Your complex UI card type
export type ProjectCardItem = {
  id: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  href?: string;
  stats?: {
    label: string;
    value: string | number;
  }[];
  status?: 'active' | 'inactive' | 'pending';
};

export function ProjectPage() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false); 

  const { data: session } = useSession();
  const hasPermission = (permissionCode: string): boolean => {
    return session?.user?.permissions?.includes(permissionCode) ?? false;
  };

  // Fetch projects using generated React Query hook
  const { data: projectsResponse, isLoading } = useListProjectsApiV1ProjectsGet(PrimeAGAppClient, {
    // Optional: Add query parameters for pagination
    // query: {
    //   skip: 0,
    //   limit: 50,
    //   is_active: true
    // }
  });

  // Extract projects from Laravel pagination response
  const projects = projectsResponse?.data || [];

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 border border-green-200';
      case 'inactive':
        return 'bg-gray-100 text-gray-800 border border-gray-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      default:
        return 'bg-blue-100 text-blue-800 border border-blue-200';
    }
  };

  const handleClick = (e: React.MouseEvent, projectId: string) => {
    e.preventDefault();
    const projectPath = routes.project(projectId);
    router.push(projectPath);
  };

  const handleAddProject = () => {
    setIsModalOpen(true); 
  };

  const handleManageUsers = () => {
    router.push('/users');
  };

  const projectCards: ProjectCardItem[] = projects ? projects.map((project: any) => ({
    id: project.id.toString(), // Convert integer ID to string for consistency
    title: project.name,
    description: project.description || '',
    icon: <Folder className="h-6 w-6" />,
    status: project.is_active ? 'active' : 'inactive',
    stats: [ 
      { label: 'Scripts', value: 0 },
      { label: 'Schedules', value: 0 },
      { label: 'Success Rate', value: 'N/A' },
    ],
  })) : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground mt-1">Manage and monitor your projects</p>
        </div>
        
        <div className="flex items-center gap-2">
          {hasPermission('admin:users:manage') && (
            <Button onClick={handleManageUsers} variant="secondary" className="gap-2">
              <Users className="h-4 w-4" />
              Manage Users
            </Button>
          )}
          
          {hasPermission('project:create') && (
            <Button onClick={handleAddProject} className="gap-2">
              <Plus className="h-4 w-4" />
              Add New Project
            </Button>
          )}
        </div>
      </div>

      {isLoading && (
        <div className="flex justify-center p-12">
          <Loader2 className="h-8 w-8 animate-spin" />
          <span className="ml-2">Loading projects...</span>
        </div>
      )}

      {!isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectCards.map((project) => (
            <div
              key={project.id}
              onClick={(e) => handleClick(e, project.id)}
              className="group h-full cursor-pointer"
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 hover:border-primary/50 hover:-translate-y-1 bg-gradient-to-br from-card to-card/50">
                <CardHeader className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="p-3 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl text-primary group-hover:from-primary/30 group-hover:to-primary/20 transition-all duration-300 shadow-sm">
                      {project.icon}
                    </div>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(project.status)} backdrop-blur-sm`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors flex items-center justify-between leading-tight">
                      <span>{project.title}</span>
                      <ArrowRight className="h-5 w-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed">{project.description}</CardDescription>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/50">
                    {project.stats?.map((stat, index) => (
                      <div key={index} className="text-center space-y-1">
                        <p className="text-2xl font-bold bg-gradient-to-br from-primary to-primary/70 bg-clip-text text-transparent">
                          {stat.value}
                        </p>
                        <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      )}

      <AddProjectModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}