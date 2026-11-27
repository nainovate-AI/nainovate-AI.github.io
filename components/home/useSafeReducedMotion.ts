'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * The visitor's reduced-motion setting, but only after the first render.
 * The server cannot know it, so the first browser render must match the
 * server's (motion on); otherwise React rebuilds the whole page on hydration
 * and the inline dark-theme attribute on <html> is lost.
 */
export function useSafeReducedMotion(): boolean {
  const prefers = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!prefers;
}
