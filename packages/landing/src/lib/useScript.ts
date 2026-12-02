'use client';

import { useEffect, useState } from 'react';

const scripts = new Map<string, Promise<void>>();

export const loadScript = (src: string): Promise<void> => {
  const cached = scripts.get(src);
  if (cached) return cached;

  const promise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`load failed: ${src}`));
    document.head.appendChild(script);
  });

  scripts.set(src, promise);
  return promise;
};

export const useScript = (src: string): boolean => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    loadScript(src)
      .then(() => {
        if (active) setLoaded(true);
      })
      .catch((error) => console.error(error));
    return () => {
      active = false;
    };
  }, [src]);

  return loaded;
};
