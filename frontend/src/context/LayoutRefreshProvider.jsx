import { useCallback, useMemo, useState } from 'react';
import { LayoutRefreshContext } from './LayoutRefreshContext.jsx';

export function LayoutRefreshProvider({ children }) {
  const [version, setVersion] = useState(0);
  const bump = useCallback(() => setVersion((v) => v + 1), []);

  const value = useMemo(() => ({ version, bump }), [version, bump]);

  return (
    <LayoutRefreshContext.Provider value={value}>{children}</LayoutRefreshContext.Provider>
  );
}
