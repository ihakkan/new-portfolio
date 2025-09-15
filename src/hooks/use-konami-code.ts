// @ts-nocheck
'use client';

import { useEffect, useState, useCallback } from 'react';

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a'
];

export const useKonamiCode = (callback: () => void) => {
  const [keys, setKeys] = useState([]);

  const onKeyDown = useCallback((event: KeyboardEvent) => {
    setKeys((prevKeys) => {
      const newKeys = [...prevKeys, event.key].slice(-KONAMI_CODE.length);

      if (JSON.stringify(newKeys) === JSON.stringify(KONAMI_CODE)) {
        callback();
        return [];
      }

      return newKeys;
    });
  }, [callback]);

  useEffect(() => {
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onKeyDown]);
};
