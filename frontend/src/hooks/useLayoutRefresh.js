import { useContext } from 'react';
import { LayoutRefreshContext } from '../context/LayoutRefreshContext.jsx';

export function useLayoutRefresh() {
  const ctx = useContext(LayoutRefreshContext);
  if (!ctx) {
    throw new Error('useLayoutRefresh must be used within LayoutRefreshProvider');
  }
  return ctx;
}
