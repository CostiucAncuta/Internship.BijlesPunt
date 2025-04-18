export function assertExists<T>(value: T | null | undefined, message = 'Not found'): asserts value is T {
    if (value === null || value === undefined) {
      throw new Error(message);
    }
  }
  