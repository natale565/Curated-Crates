const DB_NAME = 'shop-shop';
const DB_VERSION = 1;
const STORES = ['SubscriptionBox', 'cart'];

/** Formats a number as US dollars, e.g. 39.99 -> "$39.99". */
export function formatPrice(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value ?? 0);
}

/** "monthly" -> "Monthly" */
export function capitalize(text = '') {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Small promise wrapper around IndexedDB so the cart and product list
 * survive page reloads (and work offline).
 *   idbPromise('cart', 'get')            -> all items
 *   idbPromise('cart', 'put', item)      -> upsert by _id
 *   idbPromise('cart', 'delete', item)   -> remove by _id
 */
export function idbPromise(storeName, method, object) {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      STORES.forEach((name) => {
        if (!db.objectStoreNames.contains(name)) {
          db.createObjectStore(name, { keyPath: '_id' });
        }
      });
    };

    request.onerror = () => reject(request.error);

    request.onsuccess = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(storeName)) {
        reject(new Error(`IndexedDB store "${storeName}" not found`));
        return;
      }

      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      tx.oncomplete = () => db.close();

      let op;
      switch (method) {
        case 'put':
          op = store.put(object);
          op.onsuccess = () => resolve(object);
          break;
        case 'get':
          op = store.getAll();
          op.onsuccess = () => resolve(op.result);
          break;
        case 'delete':
          op = store.delete(object._id);
          op.onsuccess = () => resolve(object._id);
          break;
        default:
          reject(new Error(`Unknown IndexedDB method "${method}"`));
          return;
      }
      op.onerror = () => reject(op.error);
    };
  });
}
