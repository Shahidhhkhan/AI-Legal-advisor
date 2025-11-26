
import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      // Only update if the value has actually changed
      if (JSON.stringify(debouncedValue) !== JSON.stringify(value)) {
        setDebouncedValue(value);
      }
    }, delay);

    // Cleanup the timeout on every render, ensures we only run the last one
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay, debouncedValue]); // Add debouncedValue to dependencies

  return debouncedValue;
}
