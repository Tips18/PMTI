import { afterEach, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';

// Clears browser-side state between PMTI integration tests.
function resetBrowserState(): void {
  localStorage.clear();
}

// Provides a clipboard mock for result-page interactions in test runs.
function installClipboardStub(): void {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: {
      writeText: vi.fn().mockResolvedValue(undefined),
    },
  });
}

installClipboardStub();
afterEach(resetBrowserState);