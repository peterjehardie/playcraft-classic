import { error } from '@sveltejs/kit';
import { dyads, dyadsBySlug } from '$lib/dyads/index.js';

export const prerender = true;

export function entries() {
  return dyads.map((d) => ({ slug: d.slug }));
}

export function load({ params }) {
  const dyad = dyadsBySlug[params.slug];
  if (!dyad) throw error(404, 'No such dyad');
  return { dyad };
}
