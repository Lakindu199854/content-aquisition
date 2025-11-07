// src/types/platform.ts

// Type for JSONB fields
export type JsonValue =
  | string
  | number
  | boolean
  | null
  | { [key: string]: JsonValue }
  | JsonValue[];

/** 1. User (from User table) */
export interface User {
  id: string; // UUID
  external_id: string | null;
  email: string;
  is_active: boolean;
  created_at: string; // ISO 8601 string
  updated_at: string; // ISO 8601 string
}

/** 2. Project (from Project table) */
export interface Project {
  id: string; // UUID
  name: string;
  description: string | null;
  created_at: string; // ISO 8601 string
  updated_at: string; // ISO 8601 string
}

/** 3. Role (from Role table) */
export interface Role {
  id: string; // UUID
  project_id: string | null; // null for system roles
  name: string;
  code: string;
  description: string | null;
  is_system_role: boolean;
  created_at: string; // ISO 8601 string
  updated_at: string; // ISO 8601 string
}

/** 4. Permission (from Permission table) */
export interface Permission {
  id: string; // UUID
  name: string;
  code: string;
  description: string | null;
}

/** 5. RolePermission (from RolePermission table) */
export interface RolePermission {
  id: string; // UUID
  role_id: string; // UUID
  permission_id: string; // UUID
}

/** 6. UserProjectRole (from UserProjectRole table) */
export interface UserProjectRole {
  id: string; // UUID
  user_id: string; // UUID
  project_id: string; // UUID
  role_id: string; // UUID
  assigned_by: string | null; // UUID
  created_at: string; // ISO 8601 string
}

/** 7. MasterMetadata (from Master_meta_data table) */
export interface MasterMetadata {
  id: string; // UUID
  name: string;
  is_script_data: boolean;
  type: string | null;
  project_id: string | null; // UUID
  meta_value: JsonValue;
}

/** 8. Metadata (from Meta_data table) */
export interface Metadata {
  id: string; // UUID
  master_meta_id: string; // UUID
  value: JsonValue;
}

// This will be for the /api/external/users endpoint
export interface ExternalUser {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive';
}
