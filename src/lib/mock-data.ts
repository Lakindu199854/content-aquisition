// src/lib/mock-data.ts
import {
  ExternalUser,
  MasterMetadata,
  Permission,
  Project,
  Role,
  RolePermission,
  User,
  UserProjectRole,
} from '@/types/platform';

const now = new Date().toISOString();

// 1. Users (in our app)
export const mockUsers: User[] = [
  {
    id: 'user_1',
    external_id: 'ext_701',
    email: 'admin@app.com',
    is_active: true,
    created_at: now,
    updated_at: now,
  },
  {
    id: 'user_2',
    external_id: 'ext_702',
    email: 'manager@app.com',
    is_active: true,
    created_at: now,
    updated_at: now,
  },
];

// Users from the external org (for import)
export const mockExternalUsers: ExternalUser[] = [
  { id: 'ext_701', name: 'Alice Admin', email: 'admin@app.com', status: 'active' },
  { id: 'ext_702', name: 'Bob Manager', email: 'manager@app.com', status: 'active' },
  { id: 'ext_703', name: 'Charlie User', email: 'charlie@org.com', status: 'active' },
  { id: 'ext_704', name: 'David Guest', email: 'david@org.com', status: 'inactive' },
];

// 2. Projects
export const mockProjects: Project[] = [
  {
    id: 'proj_1',
    name: 'Scraper Target Alpha',
    description: 'Scraping data from retail sites',
    created_at: now,
    updated_at: now,
  },
  {
    id: 'proj_2',
    name: 'Scraper Target Beta',
    description: 'News and article aggregation',
    created_at: now,
    updated_at: now,
  },
];

// 4. Permissions (global)
export const mockPermissions: Permission[] = [
  { id: 'perm_1', name: 'Read Project', code: 'project:read', description: 'View project details' },
  { id: 'perm_2', name: 'Edit Project', code: 'project:edit', description: 'Modify project settings' },
  { id: 'perm_3', name: 'Manage Users', code: 'project:users:manage', description: 'Add/remove users from project' },
  { id: 'perm_4', name: 'Edit Metadata', code: 'project:meta:edit', description: 'Modify project metadata' },
  { id: 'perm_5', name: 'Manage App Users', code: 'admin:users:manage', description: 'Add/remove users from the app' },
  { id: 'perm_6', name: 'Create Project', code: 'project:create', description: 'Create new projects' },
];

// 3. Roles
export const mockRoles: Role[] = [
  // System-wide role
  {
    id: 'role_1',
    project_id: null,
    name: 'System Admin',
    code: 'system:admin',
    description: 'Has all permissions on all projects',
    is_system_role: true,
    created_at: now,
    updated_at: now,
  },
  // Project-specific role
  {
    id: 'role_2',
    project_id: 'proj_1',
    name: 'Editor',
    code: 'project:editor',
    description: 'Can edit project details and metadata',
    is_system_role: false,
    created_at: now,
    updated_at: now,
  },
  {
    id: 'role_3',
    project_id: 'proj_1',
    name: 'Viewer',
    code: 'project:viewer',
    description: 'Can only view project details',
    is_system_role: false,
    created_at: now,
    updated_at: now,
  },
];

export const mockMasterMetadata: MasterMetadata[] = [];

// 5. RolePermissions (linking roles to permissions)
export const mockRolePermissions: RolePermission[] = [
  // System Admin (role_1) has all permissions
  { id: 'rp_1', role_id: 'role_1', permission_id: 'perm_1' },
  { id: 'rp_2', role_id: 'role_1', permission_id: 'perm_2' },
  { id: 'rp_3', role_id: 'role_1', permission_id: 'perm_3' },
  { id: 'rp_4', role_id: 'role_1', permission_id: 'perm_4' },
  { id: 'rp_9', role_id: 'role_1', permission_id: 'perm_5' },
  { id: 'rp_10', role_id: 'role_1', permission_id: 'perm_6' },

  // Editor (role_2) has edit project and edit metadata
  { id: 'rp_5', role_id: 'role_2', permission_id: 'perm_1' },
  { id: 'rp_6', role_id: 'role_2', permission_id: 'perm_2' },
  { id: 'rp_7', role_id: 'role_2', permission_id: 'perm_4' },

  // Viewer (role_3) has read project
  { id: 'rp_8', role_id: 'role_3', permission_id: 'perm_1' },
];

// 6. UserProjectRoles (assigning users to projects with roles)
export const mockUserProjectRoles: UserProjectRole[] = [
  // user_1 (Admin) is System Admin on Project 1
  {
    id: 'upr_1',
    user_id: 'user_1',
    project_id: 'proj_1',
    role_id: 'role_1',
    assigned_by: null,
    created_at: now,
  },
  // user_2 (Manager) is Editor on Project 1
  {
    id: 'upr_2',
    user_id: 'user_2',
    project_id: 'proj_1',
    role_id: 'role_2',
    assigned_by: 'user_1',
    created_at: now,
  },
  // user_2 (Manager) is also Editor on Project 2
  {
    id: 'upr_3',
    user_id: 'user_2',
    project_id: 'proj_2',
    role_id: 'role_2',
    assigned_by: 'user_1',
    created_at: now,
  },
];