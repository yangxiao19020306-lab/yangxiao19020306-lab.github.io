// The navigation underline and project preview must not prevent the page from mounting.
export function observeSize(element, measure) {
  const update = () => measure(element.clientWidth);
  if (typeof ResizeObserver === 'function') {
    const observer = new ResizeObserver(([entry]) => measure(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }

  update();
  window.addEventListener('resize', update);
  return () => window.removeEventListener('resize', update);
}
