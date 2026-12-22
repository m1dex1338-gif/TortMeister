import { useSyncExternalStore } from 'react';

// Keep aligned with the mobile media queries in the page styles.
const mobileLayout = window.matchMedia('(width < 48rem)');

function subscribe(onChange) {
  mobileLayout.addEventListener('change', onChange);
  return () => mobileLayout.removeEventListener('change', onChange);
}

function getSnapshot() {
  return mobileLayout.matches;
}

export function useMobileLayout() {
  return useSyncExternalStore(subscribe, getSnapshot);
}
