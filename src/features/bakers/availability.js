const formatter = new Intl.DateTimeFormat('uk-UA', {
  day: 'numeric', month: 'long', timeZone: 'UTC',
});

const formatterWithYear = new Intl.DateTimeFormat('uk-UA', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});

export function formatDateWithYear(iso) {
  return formatterWithYear.format(new Date(iso)).replace(/ р\.$/, '');
}

export function formatDate(iso) {
  return formatter.format(new Date(iso));
}

export function shortDate(iso) {
  return iso.slice(8) + '.' + iso.slice(5, 7);
}

// The demonstration calendar opens on the month shown in the design.
const demoYear = 2026;
const months = Array.from({ length: 12 }, (_, month) =>
  formatter.format(new Date(Date.UTC(demoYear, month, 1))).split(' ')[1]
);

export function parseDate(text) {
  const value = text.trim().toLocaleLowerCase('uk');
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const local = /^(\d{1,2})(?:[./-](\d{1,2})|\s+([а-яіїєґ]+))(?:[./\s-]+(\d{4}))?$/.exec(value);
  if (!iso && !local) return '';

  const day = Number(iso ? iso[3] : local[1]);
  const month = iso ? Number(iso[2]) : Number(local[2] || months.indexOf(local[3]) + 1);
  const year = Number(iso ? iso[1] : local[4] || demoYear);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() + 1 !== month || date.getUTCDate() !== day) return '';
  return date.toISOString().slice(0, 10);
}
