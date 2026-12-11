import { error } from '@sveltejs/kit';
import { writing } from '$lib/portfolio/work.js';

export function entries() {
  return writing.map(({ slug }) => ({ slug }));
}

export function load({ params }) {
  const entry = writing.find(({ slug }) => slug === params.slug);
  if (!entry) error(404, 'Page not found');
  return { entry };
}
