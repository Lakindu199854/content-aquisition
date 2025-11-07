// src/app/users/_components/PermissionsTab.tsx
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { apiClient } from '@/lib/api-client';
import { Permission } from '@/types/platform';
import { useQuery } from '@tanstack/react-query';
import { Loader2, ShieldCheck } from 'lucide-react';

// 1. Helper function to fetch permissions
const getPermissions = async (): Promise<Permission[]> => {
  const { data } = await apiClient.get('/permissions');
  return data;
};

export function PermissionsTab() {
  // 2. Fetch all permissions using React Query
  const { data: permissions, isLoading } = useQuery({
    queryKey: ['permissions'],
    queryFn: getPermissions,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Available Permissions</CardTitle>
        <CardDescription>
          These are all the permissions available in the system that can be assigned to roles.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        )}
        {!isLoading && permissions && (
          <Table>
            <TableCaption>A list of all system permissions.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {permissions.map((perm) => (
                <TableRow key={perm.id}>
                  <TableCell className="font-medium flex items-center">
                    <ShieldCheck className="h-4 w-4 mr-2" />
                    {perm.name}
                  </TableCell>
                  <TableCell>
                    <code className="bg-gray-100 p-1 rounded">{perm.code}</code>
                  </TableCell>
                  <TableCell>{perm.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}