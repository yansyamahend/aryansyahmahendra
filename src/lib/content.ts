import { getCollection, type CollectionKey } from 'astro:content';

export async function publicEntries<C extends CollectionKey>(collection: C) {
  const entries = await getCollection(collection, ({ data }) => !data.draft);

  return entries.sort((a, b) => {
    const aDate = a.data.date?.toISOString() ?? '';
    const bDate = b.data.date?.toISOString() ?? '';
    return bDate.localeCompare(aDate, 'en') || a.id.localeCompare(b.id, 'en');
  });
}

const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatDate(date: Date) {
  return dateFormatter.format(date);
}

const ordinalRules = new Intl.PluralRules('en', { type: 'ordinal' });
const suffixes = { one: 'st', two: 'nd', few: 'rd', other: 'th', zero: 'th', many: 'th' };

export function formatRank(rank: number) {
  return `${rank}${suffixes[ordinalRules.select(rank)]}`;
}
