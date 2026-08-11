import { sql } from '@vercel/postgres';

export async function load() {
	const startTime = Date.now();

	try {
		const { rows: machines } = await sql`
			SELECT m.*, l.name as location_name
			FROM machines m
			LEFT JOIN locations l ON m.current_location_id = l.id
			WHERE m.visible_on_site = true
			ORDER BY m.display_order ASC, m.created_at DESC
		`;

		return {
			machines,
			duration: Date.now() - startTime
		};
	} catch (error) {
		console.error('Error loading machines:', error);
		return {
			machines: [],
			duration: Date.now() - startTime,
			error: 'Failed to load machines'
		};
	}
}
