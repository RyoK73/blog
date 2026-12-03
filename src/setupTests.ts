import "@testing-library/jest-dom/vitest"; // Pre-import

// jsdom does not have ResizeObserver. A no-op stub is enough because jsdom has no layout.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
