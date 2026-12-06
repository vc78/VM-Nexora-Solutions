import { lazy, type ComponentType } from 'react';

export function lazyWithPreload(loader: () => Promise<{ default: ComponentType }>) {
  let Resolved: ComponentType | null = null;

  const preload = () =>
    loader().then((mod) => {
      Resolved = mod.default;
      return mod;
    });

  const LazyComponent = lazy(preload);

  function PreloadableRoute() {
    if (Resolved) {
      const Component = Resolved;
      return <Component />;
    }
    return <LazyComponent />;
  }

  PreloadableRoute.preload = preload;
  return PreloadableRoute;
}
