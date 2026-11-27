export type StoreName =
  | 'profile'
  | 'progress'
  | 'vocabulary'
  | 'assessments'
  | 'writingDrafts'
  | 'placementHistory';

export interface IStorageAdapter {
  get<T>(store: StoreName, key: string): Promise<T | null>;
  getAll<T>(store: StoreName): Promise<T[]>;
  put<T>(store: StoreName, value: T, key?: string): Promise<void>;
  delete(store: StoreName, key: string): Promise<void>;
  clearStore(store: StoreName): Promise<void>;
  clearAll(): Promise<void>;
}

const DB_NAME = 'english_for_university_db';
const DB_VERSION = 1;

const STORE_KEY_PATHS: Record<StoreName, string> = {
  profile: 'id',
  progress: 'lessonId',
  vocabulary: 'termId',
  assessments: 'id',
  writingDrafts: 'id',
  placementHistory: 'id',
};

class IndexedDBStorageAdapter implements IStorageAdapter {
  private dbPromise: Promise<IDBDatabase> | null = null;
  private memoryFallback = new Map<string, Map<string, unknown>>();

  private getMemoryStore(store: StoreName): Map<string, unknown> {
    if (!this.memoryFallback.has(store)) {
      this.memoryFallback.set(store, new Map());
    }
    return this.memoryFallback.get(store)!;
  }

  private openDB(): Promise<IDBDatabase> {
    if (typeof indexedDB === 'undefined') {
      return Promise.reject(new Error('IndexedDB unavailable'));
    }
    if (this.dbPromise) return this.dbPromise;

    this.dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        (Object.keys(STORE_KEY_PATHS) as StoreName[]).forEach((storeName) => {
          if (!db.objectStoreNames.contains(storeName)) {
            db.createObjectStore(storeName, { keyPath: STORE_KEY_PATHS[storeName] });
          }
        });
      };

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });

    return this.dbPromise;
  }

  async get<T>(store: StoreName, key: string): Promise<T | null> {
    try {
      const db = await this.openDB();
      return await new Promise<T | null>((resolve, reject) => {
        const tx = db.transaction(store, 'readonly');
        const req = tx.objectStore(store).get(key);
        req.onsuccess = () => resolve((req.result as T) ?? null);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return (this.getMemoryStore(store).get(key) as T) ?? null;
    }
  }

  async getAll<T>(store: StoreName): Promise<T[]> {
    try {
      const db = await this.openDB();
      return await new Promise<T[]>((resolve, reject) => {
        const tx = db.transaction(store, 'readonly');
        const req = tx.objectStore(store).getAll();
        req.onsuccess = () => resolve((req.result as T[]) ?? []);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return Array.from(this.getMemoryStore(store).values()) as T[];
    }
  }

  async put<T>(store: StoreName, value: T, key?: string): Promise<void> {
    try {
      const db = await this.openDB();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(store, 'readwrite');
        tx.objectStore(store).put(value);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      const keyField = STORE_KEY_PATHS[store];
      const resolvedKey =
        key ?? String((value as Record<string, unknown>)[keyField] ?? 'default');
      this.getMemoryStore(store).set(resolvedKey, value);
    }
  }

  async delete(store: StoreName, key: string): Promise<void> {
    try {
      const db = await this.openDB();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(store, 'readwrite');
        tx.objectStore(store).delete(key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      this.getMemoryStore(store).delete(key);
    }
  }

  async clearStore(store: StoreName): Promise<void> {
    try {
      const db = await this.openDB();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(store, 'readwrite');
        tx.objectStore(store).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      this.getMemoryStore(store).clear();
    }
  }

  async clearAll(): Promise<void> {
    const stores: StoreName[] = [
      'profile',
      'progress',
      'vocabulary',
      'assessments',
      'writingDrafts',
      'placementHistory',
    ];
    await Promise.all(stores.map((s) => this.clearStore(s)));
  }
}

export const LocalStoragePreferences = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(`efu_${key}`);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(`efu_${key}`, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors gracefully
    }
  },
};

// Singleton storage adapter; easily swappable with a cloud repository adapter in future releases.
export const storageAdapter: IStorageAdapter = new IndexedDBStorageAdapter();
