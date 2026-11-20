import { vi } from 'vitest';

if (!window.matchMedia) {
  vi.stubGlobal('matchMedia', (media: string) => ({
    matches: false,
    media,
    onchange() {},
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent: () => true,
  } satisfies MediaQueryList));
}

if (!window.Worker) {
  vi.stubGlobal('Worker', class extends EventTarget {});
}
