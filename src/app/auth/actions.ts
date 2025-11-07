'use server';

// Removed unused imports - using direct fetch API calls instead
import { cookies } from 'next/headers';
import { Credentials } from './login/page_old';

export async function loginAction(creds: Credentials) {
  try {
    // Use the correct backend endpoint
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'}/v1/user/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: creds.username,
        password: creds.password,
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Authentication failed');
    }

    // Set user info in cookies for server-side access
    (await cookies()).set('_user_id', data.user_id || '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
    });

    (await cookies()).set('_username', data.username || '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
    });

    // Return the user info for client-side use
    return {
      success: true,
      user_id: data.user_id,
      username: data.username,
      message: data.message,
    };
  } catch (error: any) {
    console.error('Login error:', error);
    return {
      success: false,
      detail: error.message || 'Authentication failed',
    };
  }
}
