/**
 * Future Cloud Synchronization Service (Disabled in Initial Free GitHub Release).
 *
 * Designed so that future cloud migration (Student Accounts, Cross-Device Sync,
 * Teacher/University Dashboards, Multi-University Content Management) can plug
 * into this service contract without modifying any learning modules.
 */

export interface CloudSyncStatus {
  enabled: boolean;
  mode: 'local-only' | 'cloud-sync';
  lastSyncedAt: string | null;
}

export interface ICloudSyncProvider {
  pushLocalSnapshot(): Promise<void>;
  pullRemoteSnapshot(): Promise<void>;
}

export const SyncService = {
  getStatus(): CloudSyncStatus {
    return {
      enabled: false,
      mode: 'local-only',
      lastSyncedAt: null,
    };
  },

  async syncNow(): Promise<{ synced: boolean; reasonAr: string; reasonEn: string }> {
    return {
      synced: false,
      reasonAr: 'المزامنة السحابية معطلة في الإصدار المجاني المحلي؛ يتم حفظ تقدمك محلياً في IndexedDB.',
      reasonEn: 'Cloud sync is disabled in the free local-first edition; progress is saved in IndexedDB.',
    };
  },
};
