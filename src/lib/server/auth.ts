// src/lib/server/auth.ts
import { GetServerSidePropsContext, NextApiRequest, NextApiResponse } from 'next';
import { DefaultSession, NextAuthOptions, getServerSession } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

// Import mock data and helper function
import {
  mockPermissions,
  mockRolePermissions,
  mockRoles,
  mockUserProjectRoles,
  mockUsers,
} from '@/lib/mock-data';
import { User } from '@/types/platform';
// --- END MOCK DATA ---

console.log('Node env: ', process.env.NODE_ENV);

// --- (Keep the Type Declarations) ---
declare module 'next-auth' {
  // eslint-disable-next-line no-unused-vars
  interface Session {
    user: { id: string; permissions: string[] } & DefaultSession['user'];
  }
}
declare module 'next-auth/jwt' {
  interface JWT {
    userId: string;
    permissions: string[];
  }
}

async function getAppUser(email: string): Promise<{
  user: User;
  permissions: Set<string>;
}> {
  // Find the user in our internal DB based on the login email
  let appUser = mockUsers.find((u) => u.email === email);

  // If no user is found, throw an error
  if (!appUser) {
    throw new Error(`Mock user with email ${email} not found in mock-data.ts`);
  }

  // Get all their permission codes
  const assignments = mockUserProjectRoles.filter(
    (upr) => upr.user_id === appUser.id
  );
  const permissions = new Set<string>();

  for (const assignment of assignments) {
    const role = mockRoles.find((r) => r.id === assignment.role_id);
    if (!role) continue;

    const permissionLinks = mockRolePermissions.filter(
      (rp) => rp.role_id === role.id
    );

    for (const link of permissionLinks) {
      const permission = mockPermissions.find(
        (p) => p.id === link.permission_id
      );
      if (permission) {
        permissions.add(permission.code);
      }
    }
  }
  return { user: appUser, permissions: permissions };
}

// 2. Define and EXPORT authOptions
export const authOptions = {
  //COOKIE SETTINGS ---
  cookies: {
    // ... (all your cookie settings)
    sessionToken: {
      name: process.env.NODE_ENV === 'production' ? '__Secure-next-auth.session-token' : 'next-auth.session-token',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        domain: process.env.NEXTAUTH_SESSION_TOKEN_COOKIE_DOMAIN,
        secure: process.env.NODE_ENV === 'production',
      },
    },
    csrfToken: {
      name: process.env.NODE_ENV === 'production' ? '__Secure-next-auth.csrf-token' : 'next-auth.csrf-token',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        domain: process.env.NEXTAUTH_SESSION_TOKEN_COOKIE_DOMAIN,
        secure: process.env.NODE_ENV === 'production',
      },
    },
    callbackUrl: {
      name: process.env.NODE_ENV === 'production' ? '__Secure-next-auth.callback-url' : 'next-auth.callback-url',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        domain: process.env.NEXTAUTH_SESSION_TOKEN_COOKIE_DOMAIN,
        secure: process.env.NODE_ENV === 'production',
      },
    },
  },
  //COOKIE SETTINGS ---

  providers: [
    CredentialsProvider({
      name: 'Mock SSO',
      credentials: {
        email: { label: "Email", type: "text" },
      },
      async authorize(credentials) {
        // 1. Get the email from the login page
        const email = credentials?.email; 
        if (!email) {
          console.error("No email provided to authorize");
          return null;
        }

        console.log("Attempting mock login for:", email);

        // 2. Find the user in our mock data
        const appUser = mockUsers.find(u => u.email === email);

        if (appUser) {
          // 3. Return the user if found
          return {
            id: appUser.id,
            email: appUser.email,
          };
        }
        
        // Return null if user not found
        console.error("No mock user found with email:", email);
        return null;
      },
    }),
  ],
  pages: {
    signIn: '/auth/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user && user.email) {
        const { user: appUser, permissions } = await getAppUser(user.email);
        token.userId = appUser.id;
        token.permissions = Array.from(permissions);
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.userId;
      session.user.permissions = token.permissions;
      return session;
    },
  },
} satisfies NextAuthOptions;


export function getServerAuthSession(
  ...args: [GetServerSidePropsContext['req'], GetServerSidePropsContext['res']] | [NextApiRequest, NextApiResponse] | []
) {
  return getServerSession(...args, authOptions);
}