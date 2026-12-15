const routes = new Set(['title', 'prologue', 'settings', 'counter', 'mission01', 'mission01-after', 'mission02', 'mission03', 'mission04', 'mission05', 'mission06', 'mission07', 'mission08', 'mission09', 'mission10', 'mission11', 'mission12', 'mission13', 'mission14', 'mission15', 'minigames', 'chapters', 'story-menu']);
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
