// src/app/users/page.tsx
'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ImportUserModal } from '@/components/users';
import { apiClient } from '@/lib/api-client';
import { User } from '@/types/platform';
import { useQuery } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';

// Helper function to fetch users *in our app*
const getAppUsers = async (): Promise<User[]> => {
  const { data } = await apiClient.get('/users');
  return data;
};

export default function UserManagementPage() {
  const { data: appUsers, isLoading } = useQuery({
    queryKey: ['appUsers'],
    queryFn: getAppUsers,
  });

  // Roles & permissions UI (application-scoped)
  const [roles, setRoles] = useState<string[]>(['Admin', 'Editor', 'Viewer']);
  const [newRole, setNewRole] = useState('');
  const [rolePermissions, setRolePermissions] = useState<Record<string, string[]>>({
    Admin: ['Read content', 'Download content', 'Edit metadata', 'Manage schedules', 'Manage users'],
    Editor: ['Read content', 'Edit metadata'],
    Viewer: ['Read content'],
  });
  const [editingRole, setEditingRole] = useState<string | null>(null);

  const permissionDescriptions: Record<string, string> = {
    'Read content': 'View content and metadata in the application.',
    'Download content': 'Download files and assets from the application.',
    'Edit metadata': 'Modify metadata fields for documents.',
    'Manage schedules': 'Create and edit scheduled tasks and scripts.',
    'Manage users': 'Add/remove users and assign roles.',
  };
  const permissions = Object.keys(permissionDescriptions);

  // Member roles mapping (application-level)
  const [memberRoles, setMemberRoles] = useState<Record<string, string>>({});

  // Initialize memberRoles when appUsers load
  useEffect(() => {
    if (!appUsers) return;
    setMemberRoles((prev) => {
      const copy = { ...prev };
      appUsers.forEach((u) => {
        if (!copy[u.id]) copy[u.id] = 'Viewer';
      });
      return copy;
    });
  }, [appUsers]);

  function addRole() {
    const role = newRole.trim();
    if (!role) return;
    if (!roles.includes(role)) {
      setRoles((r) => [...r, role]);
      setRolePermissions((prev) => ({ ...prev, [role]: [] }));
      setNewRole('');
    }
  }

  function togglePermissionForRole(role: string, permission: string) {
    setRolePermissions((prev) => {
      const current = prev[role] || [];
      const has = current.includes(permission);
      return { ...prev, [role]: has ? current.filter((p) => p !== permission) : [...current, permission] };
    });
  }

  function setMemberRole(userId: string, role: string) {
    setMemberRoles((prev) => ({ ...prev, [userId]: role }));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <p className="text-muted-foreground mt-1">Import users and manage their roles.</p>
        </div>
        <div className="flex-shrink-0">
          <ImportUserModal appUsers={appUsers || []} />
        </div>
      </div>

      <Tabs defaultValue="users">
        <TabsList>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="roles">Roles</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>Application Users</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading && (
                <div className="flex justify-center p-8">
                  <Loader2 className="h-8 w-8 animate-spin" />
                </div>
              )}
              {!isLoading && appUsers && (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Email</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Joined</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {appUsers.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>
                            <Badge variant={user.is_active ? 'default' : 'destructive'}>
                              {user.is_active ? 'Active' : 'Inactive'}
                            </Badge>
                          </TableCell>
                          <TableCell>{new Date(user.created_at).toLocaleDateString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="members">
          <Card>
            <CardHeader>
              <CardTitle>Members</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {!appUsers && <div className="text-sm text-muted-foreground">No users loaded.</div>}
                {appUsers?.map((u) => (
                  <div key={u.id} className="flex items-center justify-between p-3 rounded-md border">
                    <div>
                      <div className="font-medium">{u.email}</div>
                      <div className="text-sm text-muted-foreground">{u.external_id ?? ''}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <select
                        value={memberRoles[u.id] || 'Viewer'}
                        onChange={(e) => setMemberRole(u.id, e.target.value)}
                        className="rounded-md border px-2 py-1"
                      >
                        {roles.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                      <Badge variant={u.is_active ? 'default' : 'destructive'}>{u.is_active ? 'Active' : 'Inactive'}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles">
          <Card>
            <CardHeader>
              <CardTitle>Roles</CardTitle>
              <div className="text-sm text-muted-foreground">Create and manage roles and their permissions</div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    className="flex-1 rounded-md border px-3 py-2"
                    placeholder="New role name"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                  />
                  <Button onClick={addRole}>Add</Button>
                </div>

                <div className="space-y-2">
                  {roles.map((r) => (
                    <div key={r} className="p-2 rounded border">
                      <div className="flex items-center justify-between">
                        <div className="font-medium">{r}</div>
                        <div className="flex items-center gap-3">
                          <div className="text-sm text-muted-foreground">{Object.values(memberRoles).filter((x) => x === r).length} members</div>
                          {editingRole === r ? (
                            <Button size="sm" variant="default" onClick={() => setEditingRole(null)}>
                              Done
                            </Button>
                          ) : (
                            <Button size="sm" variant="ghost" onClick={() => setEditingRole(r)}>
                              Edit
                            </Button>
                          )}
                        </div>
                      </div>

                      {editingRole === r ? (
                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {permissions.map((p) => (
                            <label key={p} className="flex items-center gap-2 text-sm p-2 rounded border">
                              <input
                                type="checkbox"
                                checked={(rolePermissions[r] || []).includes(p)}
                                onChange={() => togglePermissionForRole(r, p)}
                                className="h-4 w-4 rounded"
                              />
                              <div>
                                <div className="font-medium">{p}</div>
                                <div className="text-xs text-muted-foreground">{permissionDescriptions[p]}</div>
                              </div>
                            </label>
                          ))}
                        </div>
                      ) : (
                        <div className="mt-2 text-sm text-muted-foreground">{(rolePermissions[r] || []).length} permissions</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permissions">
          <Card>
            <CardHeader>
              <CardTitle>Permissions</CardTitle>
              <div className="text-sm text-muted-foreground">What each permission allows</div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-2">
                {permissions.map((p) => (
                  <div key={p} className="p-3 rounded border">
                    <div className="font-medium">{p}</div>
                    <div className="text-sm text-muted-foreground">{permissionDescriptions[p]}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}