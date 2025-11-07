'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { useState } from 'react';
 
interface User {
  id: number;
  name: string;
  email: string;
}

// Single role per member
interface Member extends User {
  role: string;
}

export default function ProjectUserManagement({ projectId }: { projectId?: string }) {
  // Mock data: all users in the system
  const [allUsers] = useState<User[]>([
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com' },
    { id: 2, name: 'Bob Williams', email: 'bob@example.com' },
    { id: 3, name: 'Carla Gomez', email: 'carla@example.com' },
    { id: 4, name: 'David Smith', email: 'david@example.com' },
  ]);

  // Members of this project (local state)
  const [members, setMembers] = useState<Member[]>([
    // pre-seeded example member
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Viewer' },
  ]);

  // Roles and permissions
  const [roles, setRoles] = useState<string[]>(['Admin', 'Editor', 'Viewer', 'Super User']);
  const [newRole, setNewRole] = useState('');
  // Permissions assigned per role
  const [rolePermissions, setRolePermissions] = useState<Record<string, string[]>>({
    Admin: ['Read content', 'Download content', 'Edit metadata', 'Manage schedules', 'Manage users'],
    Editor: ['Read content', 'Edit metadata'],
    Viewer: ['Read content'],
    'Super User': ['Read content', 'Download content', 'Edit metadata', 'Manage schedules'],
  });
  const [editingRole, setEditingRole] = useState<string | null>(null);

  const permissionDescriptions: Record<string, string> = {
    'Read content': 'View content and metadata in the project.',
    'Download content': 'Download files and assets from the project.',
    'Edit metadata': 'Modify metadata fields for documents.',
    'Manage schedules': 'Create and edit scheduled tasks and scripts.',
    'Manage users': 'Add/remove users and assign roles within the project.',
  };

  const permissions = Object.keys(permissionDescriptions);

  function addUserToProject(user: User) {
    const exists = members.find((m) => m.id === user.id);
    if (exists) return;
    setMembers((prev) => [...prev, { ...user, role: 'Viewer' }]);
  }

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

  function setMemberRole(memberId: number, role: string) {
    setMembers((prev) => prev.map((m) => (m.id === memberId ? { ...m, role } : m)));
  }

  function removeMember(memberId: number) {
    setMembers((prev) => prev.filter((m) => m.id !== memberId));
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">User Management</h2>
        <div className="text-sm text-muted-foreground">Project: {projectId ?? 'Global'}</div>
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
              <CardTitle>All Users</CardTitle>
              <div className="text-sm text-muted-foreground">Add a user to the project</div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {allUsers.map((u) => {
                  const added = members.some((m) => m.id === u.id);
                  return (
                    <div key={u.id} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{u.name}</div>
                        <div className="text-sm text-muted-foreground">{u.email}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {added ? <Badge className="bg-green-100 text-green-800">Added</Badge> : null}
                        {!added ? (
                          <Button size="sm" variant="default" onClick={() => addUserToProject(u)}>
                            Add User
                          </Button>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="members">
          <Card>
            <CardHeader>
              <CardTitle>Project Members & Role Assignment</CardTitle>
              <div className="text-sm text-muted-foreground">Assign a single role to each member</div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {members.length === 0 && <div className="text-sm text-muted-foreground">No members yet.</div>}

                {members.map((m) => (
                  <div key={m.id} className="flex items-center justify-between p-3 rounded-md border">
                    <div>
                      <div className="font-medium">{m.name}</div>
                      <div className="text-sm text-muted-foreground">{m.email}</div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-3">
                        {roles.map((r) => (
                          <label key={r} className={cn('flex items-center gap-2 text-sm')}>
                            <input
                              type="radio"
                              name={`role-${m.id}`}
                              checked={m.role === r}
                              onChange={() => setMemberRole(m.id, r)}
                              className="h-4 w-4 rounded border"
                            />
                            <span className="whitespace-nowrap">{r}</span>
                          </label>
                        ))}
                      </div>

                      <Button size="sm" variant="destructive" onClick={() => removeMember(m.id)}>
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <div className="flex items-center gap-3 w-full">
              </div>
            </CardFooter>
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
                  <Input placeholder="New role name" value={newRole} onChange={(e) => setNewRole(e.target.value)} />
                  <Button onClick={addRole}>Add</Button>
                </div>

                <div className="space-y-2">
                  {roles.map((r) => (
                    <div key={r} className="p-2 rounded border">
                      <div className="flex items-center justify-between">
                        <div className="font-medium">{r}</div>
                        <div className="flex items-center gap-3">
                          <div className="text-sm text-muted-foreground">{members.filter((m) => m.role === r).length} members</div>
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
