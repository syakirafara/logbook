import { useSyncExternalStore } from 'react';
import { getLocale, subscribeLocale } from '../strings';

export function useLocale() {
  return useSyncExternalStore(subscribeLocale, getLocale, getLocale);
}
