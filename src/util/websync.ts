// CRM owns authentication across origins
const WEBSYNC_KEY = 'tgme_sync';

export function forceWebsync(_authed: boolean) {
  return Promise.resolve();
}

export function stopWebsync() {}

export function startWebsync() {}

export function clearWebsync() {
  localStorage.removeItem(WEBSYNC_KEY);
}
