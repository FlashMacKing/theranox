import { Injectable } from '@angular/core';
import { StoragePort } from './storage.port';

const NAMESPACE = 'theranox:';

@Injectable()
export class LocalStorageAdapter extends StoragePort {
  private readonly store: Storage | null = LocalStorageAdapter.resolveStore();

  read<T>(key: string): T | null {
    const raw = this.store?.getItem(NAMESPACE + key);
    if (raw == null) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  write<T>(key: string, value: T): void {
    try {
      this.store?.setItem(NAMESPACE + key, JSON.stringify(value));
    } catch {
      /* Quota exceeded or private mode: persistence is best-effort. */
    }
  }

  remove(key: string): void {
    this.store?.removeItem(NAMESPACE + key);
  }

  private static resolveStore(): Storage | null {
    try {
      return typeof localStorage === 'undefined' ? null : localStorage;
    } catch {
      return null;
    }
  }
}
