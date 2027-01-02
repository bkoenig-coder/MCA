/**
 * Keeps the page behind an open menu or window still. Where the scroll bar takes up room, its strip stays free, in
 * black, so nothing jumps sideways. Returns the function that lets the page go again.
 */
export function holdPage() {
  const root = document.documentElement;
  const body = document.body;
  const before = [root.style.scrollbarGutter, root.style.backgroundColor, body.style.overflow];
  if (window.innerWidth > root.clientWidth) {
    root.style.scrollbarGutter = 'stable';
    root.style.backgroundColor = '#000';
  }
  body.style.overflow = 'hidden';
  return () => {
    [root.style.scrollbarGutter, root.style.backgroundColor, body.style.overflow] = before;
  };
}
