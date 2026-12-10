/**
 * Persistence abstraction. Consumers depend on this port, never on `localStorage` directly,
 * so the backing store can be swapped (memory, cookies, server…) without touching them.
 */
export abstract class StoragePort {
  abstract read<T>(key: string): T | null;
  abstract write<T>(key: string, value: T): void;
  abstract remove(key: string): void;
}
