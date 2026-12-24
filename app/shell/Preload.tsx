// Gets a page of this game ready while the pointer rests on its link, or as soon as a finger or the keyboard lands on it,
// so the click finds it already here.
import { useEffect, useState } from 'react';
import { PrefetchPageLinks } from 'react-router';
import { clientLink } from './clientLinks';

export function Preload({ isClientPath }: { isClientPath: (pathname: string) => boolean }) {
  const [page, setPage] = useState('');
  useEffect(() => {
    let timer = 0;
    const on = (e: Event) => {
      clearTimeout(timer);
      const url = clientLink(e, isClientPath);
      // a mouse on its way across a menu crosses many links
      if (url) timer = window.setTimeout(setPage, (e as PointerEvent).pointerType === 'mouse' ? 80 : 0, url.pathname);
    };
    document.addEventListener('pointerover', on, true);
    document.addEventListener('focusin', on, true);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('pointerover', on, true);
      document.removeEventListener('focusin', on, true);
    };
  }, [isClientPath]);
  return page ? <PrefetchPageLinks page={page} /> : null;
}
