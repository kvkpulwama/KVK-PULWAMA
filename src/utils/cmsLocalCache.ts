const DB_NAME = 'kvk_pulwama_cms_cache_v1';
const STORE_NAME = 'snapshots';
const SNAPSHOT_KEY = 'latest_cms_state';
const META_LOCAL_KEY = 'kvk_pulwama_cms_meta_v1';

export interface CmsCachedMeta {
  savedAt: number;
  syncedAt?: number;
  lastUpdatedLabel: string;
  hasCustomData: boolean;
}

function openCacheDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const database = req.result;
        if (!database.objectStoreNames.contains(STORE_NAME)) {
          database.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveCmsSnapshot<T>(
  payload: T,
  lastUpdatedLabel: string,
  markSynced = true
): Promise<void> {
  if (typeof window === 'undefined') return;
  const now = Date.now();
  let previousSyncedAt: number | undefined;
  try {
    const rawMeta = window.localStorage.getItem(META_LOCAL_KEY);
    if (rawMeta) {
      const parsed = JSON.parse(rawMeta) as Partial<CmsCachedMeta>;
      if (typeof parsed.syncedAt === 'number') {
        previousSyncedAt = parsed.syncedAt;
      }
    }
  } catch {
    // Ignore parse errors
  }

  const nextSyncedAt = markSynced ? now : previousSyncedAt;

  try {
    const meta: CmsCachedMeta = {
      savedAt: now,
      syncedAt: nextSyncedAt,
      lastUpdatedLabel,
      hasCustomData: true,
    };
    window.localStorage.setItem(META_LOCAL_KEY, JSON.stringify(meta));
  } catch {
    // Ignore localStorage failures
  }

  const database = await openCacheDb();
  if (!database) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = database.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(
        {
          savedAt: now,
          syncedAt: nextSyncedAt,
          lastUpdatedLabel,
          data: payload,
        },
        SNAPSHOT_KEY
      );
      tx.oncomplete = () => {
        database.close();
        resolve();
      };
      tx.onerror = () => {
        database.close();
        resolve();
      };
    } catch {
      database.close();
      resolve();
    }
  });
}

export async function loadCmsSnapshot<T>(): Promise<{
  savedAt: number;
  syncedAt?: number;
  lastUpdatedLabel: string;
  data: T;
} | null> {
  if (typeof window === 'undefined') return null;
  const database = await openCacheDb();
  if (!database) return null;

  return new Promise((resolve) => {
    try {
      const tx = database.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(SNAPSHOT_KEY);
      req.onsuccess = () => {
        database.close();
        const res = req.result as
          | { savedAt?: number; syncedAt?: number; lastUpdatedLabel?: string; data?: T }
          | undefined;
        if (res && res.data) {
          resolve({
            savedAt: res.savedAt ?? Date.now(),
            syncedAt: typeof res.syncedAt === 'number' ? res.syncedAt : undefined,
            lastUpdatedLabel: res.lastUpdatedLabel ?? '',
            data: res.data,
          });
        } else {
          resolve(null);
        }
      };
      req.onerror = () => {
        database.close();
        resolve(null);
      };
    } catch {
      database.close();
      resolve(null);
    }
  });
}
