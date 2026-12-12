import { useCallback, useEffect, useState } from 'react';
import { parseQuery, serializeQuery, type OrderQuery } from './orderQuery';

// Keeps filter, search, sort and page in the URL so views can be bookmarked, shared and
// restored with the back button.
export function useOrderQuery() {
  const [query, setQuery] = useState<OrderQuery>(() => parseQuery(window.location.search));

  useEffect(() => {
    const onPop = () => setQuery(parseQuery(window.location.search));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // `replace` is for keystrokes in the search box, so typing does not flood the history.
  // History is written here rather than inside a state updater, which StrictMode runs twice.
  const update = useCallback(
    (patch: Partial<OrderQuery>, { replace = false } = {}) => {
      const next = { ...query, ...patch };
      const url = `${window.location.pathname}${serializeQuery(next)}${window.location.hash}`;
      if (replace) window.history.replaceState(null, '', url);
      else window.history.pushState(null, '', url);
      setQuery(next);
    },
    [query],
  );

  return [query, update] as const;
}
