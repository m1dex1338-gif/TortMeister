export const navigation = [
  { label: 'Кондитери', href: '#/bakers' },
  { label: 'Галерея робіт', href: '#/gallery' },
  { label: 'Як це працює', href: '#steps' },
];

export function withFilters(path, query, changes = {}) {
  const params = new URLSearchParams(query);
  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  return params.size ? `${path}?${params}` : path;
}
