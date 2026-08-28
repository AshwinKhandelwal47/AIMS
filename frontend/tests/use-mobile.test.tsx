import { renderHook } from '@testing-library/react';
import { useIsMobile } from '@/hooks/use-mobile';

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: query.includes('max-width'),
    media: query,
    onchange: null,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  })),
});

test('useIsMobile returns boolean from matchMedia', () => {
  const { result } = renderHook(() => useIsMobile());
  expect(typeof result.current).toBe('boolean');
});
