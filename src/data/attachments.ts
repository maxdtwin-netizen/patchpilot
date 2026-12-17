export type Attachment = { id: string; name: string; type: string; size: number };
export function validateImage(f: File) {
  if (!['image/png','image/jpeg','image/webp'].includes(f.type)) return 'Use a PNG, JPG or WEBP image.';
  if (f.size > 3 * 1024 * 1024) return 'The image must be 3 MB or smaller.';
  return '';
}
function run<T>(mode: IDBTransactionMode, op: (s: IDBObjectStore) => IDBRequest<T>) {
  return new Promise<T>((resolve, reject) => {
    const open = indexedDB.open('patchpilot', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('images');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result, tx = db.transaction('images', mode), req = op(tx.objectStore('images'));
      tx.oncomplete = () => { db.close(); resolve(req.result); };
      tx.onabort = () => { db.close(); reject(tx.error); };
    };
  });
}
export const putImage = (id: string, blob: Blob) => run('readwrite', s => s.put(blob, id));
export const getImage = (id: string) => run<Blob | undefined>('readonly', s => s.get(id));
export const dropImages = (issues: { screenshot?: Attachment }[]) =>
  issues.forEach(i => { if (i.screenshot) run('readwrite', s => s.delete(i.screenshot!.id)).catch(console.warn); });
