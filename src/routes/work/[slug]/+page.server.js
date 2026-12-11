import { error } from '@sveltejs/kit';
import { work } from '$lib/portfolio/work.js';

export function entries() {
  return work.map(({ slug }) => ({ slug }));
}

export function load({ params }) {
  const entry = work.find(({ slug }) => slug === params.slug);
  if (!entry) error(404, 'Page not found');
  return { entry };
}
