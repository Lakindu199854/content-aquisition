'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function deleteSessionCookies() {
  (await cookies()).delete('_token');
  redirect('/');
}
