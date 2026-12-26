// A picture that got lost on the way (a weak phone signal) is asked for once more, so a page never keeps a broken one.
type Img = Pick<HTMLImageElement, 'src' | 'dataset' | 'complete' | 'naturalWidth'>;
const isLost = (i: Img) => i.complete && !i.naturalWidth;
/** Only our own pictures, and only one more time. */
export function askAgain(i: Img, home: string, later: (f: () => void) => void = f => setTimeout(f, 1500)) {
  if (i.dataset.again || !i.src.startsWith(home + '/')) return false;
  i.dataset.again = '1';
  later(() => { if (isLost(i)) i.src = String(i.src); });
  return true;
}
/** Watches the page while it is open. Gives back what stops it. */
export function watchPictures() {
  const on = (e: Event) => { if (e.target instanceof HTMLImageElement) askAgain(e.target, location.origin); };
  document.addEventListener('error', on, true);
  for (const i of document.images) if (i.currentSrc && isLost(i)) askAgain(i, location.origin); // the ones lost before the page woke up
  return () => document.removeEventListener('error', on, true);
}
