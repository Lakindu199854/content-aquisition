// src/routes.ts

// Path to the login page
export const AUTH_LOGIN_PATH = '/auth/login';

// Path to the auth callback page
export const AUTH_CALLBACK_PATH = '/auth/callback';

// The default page to redirect to after a successful login
export const DEFAULT_AUTHENTICATED_REDIRECT = '/dashboard';

// An array of routes that require authentication.
// The middleware will protect all routes starting with these paths.
export const PROTECTED_ROUTES = [
  '/dashboard',
  '/projects',
  // We will add more routes here, like '/users', '/roles', etc.
];

// We can keep it for generating links in our components.
export const routes = {
  home: '/',
  dashboard: '/dashboard',

  // dynamic project route builder
  project: (projectId: string) => `/projects/${projectId}`,
  projectDashboard: (projectId: string) => `/projects/${projectId}`,
  projectScriptScheduleNew: (projectId: string) => `/projects/${projectId}/script-schedule/new`,
  projectScriptSchedule: (projectId: string) => `/projects/${projectId}/script-schedule`,
  projectScriptsNew: (projectId: string) => `/projects/${projectId}/scripts/new`,
  projectScriptsList: (projectId: string) => `/projects/${projectId}/scripts/list`,
  projectAcquisitionSummary: (projectId: string) => `/projects/${projectId}/acquisition-summary`,
  projectAcquisitionDocs: (projectId: string) => `/projects/${projectId}/acquisition-docs`,
  projectFailedScripts: (projectId: string) => `/projects/${projectId}/failed-scripts`,


  // static
  permission: '/prime/permission',
  
  login: AUTH_LOGIN_PATH, 
 
};