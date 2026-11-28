import { useState, useEffect } from 'react';

export interface DeviceCapability {
  prefersReducedMotion: boolean;
  isLowEndDevice: boolean;
  hasWebGL: boolean;
  shouldUse3DPhysics: boolean;
}

export function useDeviceCapability(): DeviceCapability {
  const [capability, setCapability] = useState<DeviceCapability>({
    prefersReducedMotion: false,
    isLowEndDevice: false,
    hasWebGL: true,
    shouldUse3DPhysics: true,
  });

  useEffect(() => {
    // 1. Check prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersReducedMotion = mediaQuery.matches;

    // 2. Check WebGL availability
    let hasWebGL = false;
    try {
      const canvas = document.createElement('canvas');
      hasWebGL = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
    } catch {
      hasWebGL = false;
    }

    // 3. Check hardware concurrency / memory for low-end device detection
    const cores = navigator.hardwareConcurrency || 4;
    const memory = (navigator as unknown as { deviceMemory?: number }).deviceMemory || 4;
    const isLowEndDevice = cores <= 2 || memory < 2;

    const updateCapability = (reduced: boolean) => {
      setCapability({
        prefersReducedMotion: reduced,
        isLowEndDevice,
        hasWebGL,
        shouldUse3DPhysics: hasWebGL && !reduced && !isLowEndDevice,
      });
    };

    updateCapability(prefersReducedMotion);

    const listener = (event: MediaQueryListEvent) => {
      updateCapability(event.matches);
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  return capability;
}
