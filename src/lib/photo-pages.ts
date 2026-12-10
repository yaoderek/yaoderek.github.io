/**
 * The words a photo's own page wears: in its title, under it, and in place of
 * it for anyone who can't see it. Search engines read all three to tell what
 * a picture is of, and the place is most of what makes one findable.
 */

import { formatDate } from './os/format';
import type { Place } from './os/types';

type Photo = { title: string; created: string; place?: Place };

export function photoText({ title, created, place }: Photo) {
  // "Vancouver" at "Vancouver, BC" is just the place.
  const name = !place
    ? title
    : place.name.startsWith(title)
      ? place.name
      : `${title}, ${place.name}`;
  return { name, alt: name, caption: `${name}, ${formatDate(created)}.` };
}

/** The ids either side of `id`, for a page's previous and next links. */
export function neighbours(ids: string[], id: string) {
  const i = ids.indexOf(id);
  return { prev: ids[i - 1] ?? null, next: ids[i + 1] ?? null };
}
