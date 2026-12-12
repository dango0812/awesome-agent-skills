import { useCallback, useEffect, useRef, useState } from 'react';
import { parseQuery, serializeQuery, type OrderQuery } from './query';

/**
 * 필터·검색·정렬·페이지를 주소창과 맞춘다. 새로고침, 뒤로 가기, 링크 공유 후에도 같은 화면이 열린다.
 * 검색어 입력은 글자마다 기록이 쌓이지 않도록 history를 교체(replace)한다.
 */
export function useOrderQuery() {
  const [query, setQuery] = useState<OrderQuery>(() => parseQuery(window.location.search));
  const latest = useRef(query);

  useEffect(() => {
    const onPopState = () => {
      latest.current = parseQuery(window.location.search);
      setQuery(latest.current);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const update = useCallback((patch: Partial<OrderQuery>, mode: 'push' | 'replace' = 'push') => {
    // 조건이 바뀌면 첫 페이지로. 페이지 이동만 할 때는 patch에 담긴 페이지를 쓴다.
    const next = { ...latest.current, page: 1, ...patch };
    const url = `${window.location.pathname}${serializeQuery(next)}${window.location.hash}`;
    if (url !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history[mode === 'push' ? 'pushState' : 'replaceState'](null, '', url);
    }
    latest.current = next;
    setQuery(next);
  }, []);

  return [query, update] as const;
}
