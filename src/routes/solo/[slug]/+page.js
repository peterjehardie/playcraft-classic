import { error } from '@sveltejs/kit';
import { paths, pathsBySlug } from '$lib/paths/index.js';

export const prerender = true;

export function entries() {
  return paths.map((p) => ({ slug: p.slug }));
}

export function load({ params }) {
  const path = pathsBySlug[params.slug];
  if (!path) throw error(404, 'No such path');
  return { path };
}
