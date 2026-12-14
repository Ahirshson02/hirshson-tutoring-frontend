import { useEffect } from 'react';

// The header lives outside HomePage, but the sections live inside it.
// The header calls requestScroll('faq'); HomePage listens with useScrollRequest.
// If HomePage isn't mounted yet (user is on another page), the request waits
// in `pending` and HomePage picks it up as soon as it mounts.

let pending = null;
const listeners = new Set();

export function requestScroll(key) {
  pending = key;
  listeners.forEach((run) => run());
}

export function useScrollRequest(handler) {
  useEffect(() => {
    const run = () => {
      if (pending === null) return;
      const key = pending;
      pending = null;
      handler(key);
    };
    listeners.add(run);
    run(); // pick up a request made before this page mounted
    return () => listeners.delete(run);
  }, [handler]);
}