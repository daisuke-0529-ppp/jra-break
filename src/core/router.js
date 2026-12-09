const routes = new Set(['title', 'prologue', 'settings', 'counter', 'mission01', 'mission01-after', 'mission02', 'mission03', 'minigames']);
export function currentRoute(hash = location.hash) {
  const value = hash.replace(/^#\/?/, '');
  return routes.has(value) ? value : 'title';
}
export function navigate(route, replace = false) {
  if (!routes.has(route)) throw new Error('Unknown route');
  const hash = `#/${route}`;
  if (replace) location.replace(hash);
  else if (location.hash !== hash) location.hash = hash;
}
export function startRouter(render) {
  const onChange = () => render(currentRoute());
  window.addEventListener('hashchange', onChange);
  onChange();
  return () => window.removeEventListener('hashchange', onChange);
}
