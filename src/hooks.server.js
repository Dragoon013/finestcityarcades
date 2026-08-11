import { redirect, error } from '@sveltejs/kit';
import { getUserFromToken } from '$lib/auth.js';

const PUBLIC_ADMIN_PATHS = new Set(['/admin/login', '/admin/logout']);

export async function handle({ event, resolve }) {
	const { pathname } = event.url;
	const isAdminRoute = pathname.startsWith('/admin') && !PUBLIC_ADMIN_PATHS.has(pathname);
	const isProtectedApi = pathname.startsWith('/api/blob');

	if (isAdminRoute || isProtectedApi) {
		const token = event.cookies.get('auth_token');
		const user = token ? await getUserFromToken(token) : null;

		if (!user) {
			if (isProtectedApi) {
				throw error(401, 'Unauthorized');
			}
			throw redirect(302, '/admin/login');
		}

		event.locals.user = user;
	}

	return resolve(event);
}
