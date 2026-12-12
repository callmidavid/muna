'use strict';

/**
 * View-once media cache
 * ---------------------
 * When a view-once message arrives, WhatsApp keeps the media keys in that
 * message. Replies to it do not: the quoted copy loses `url`, `directPath`,
 * `mediaKey` and `fileEncSha256`, so it cannot be downloaded on its own.
 *
 * This module remembers the original media by message id for a short while, so
 * the `vv` command can still open a view-once that was replied to.
 */

const MAX_ENTRIES = 100;
const TTL_MS = 60 * 60 * 1000; // one hour

const VIEW_ONCE_WRAPPERS = ['viewOnceMessage', 'viewOnceMessageV2', 'viewOnceMessageV2Extension'];
// Containers that may hold the media without being view-once themselves.
const CONTAINERS = [...VIEW_ONCE_WRAPPERS, 'ephemeralMessage'];
const MEDIA_TYPES = ['image', 'video', 'audio'];

const entries = new Map();

function hasDownloadKeys(media) {
  return Boolean(media && (media.url || media.directPath) && media.mediaKey);
}

function viewOnceMedia(q, requireFlag = true) {
  if (!q) return null;

  let node = q.message || q;
  let wrapped = false;
  // Unwrap up to five nested containers (ephemeral -> viewOnce -> media).
  for (let depth = 0; depth < 5; depth++) {
    const key = CONTAINERS.find((k) => node && node[k] && node[k].message);
    if (!key) break;
    node = node[key].message;
    if (VIEW_ONCE_WRAPPERS.includes(key)) wrapped = true;
  }
  if (!node) return null;

  const looksViewOnce = wrapped ||
    q.viewOnce === true ||
    Boolean(q.viewOnceMessage) ||
    Boolean(q.viewOnceMessageV2) ||
    Boolean(q.viewOnceMessageV2Extension) ||
    VIEW_ONCE_WRAPPERS.includes(q.mtype);

  let type = null;
  let media = null;

  if (node.imageMessage) {
    type = 'image';
    media = node.imageMessage;
  } else if (node.videoMessage) {
    type = 'video';
    media = node.videoMessage;
  } else if (node.audioMessage) {
    type = 'audio';
    media = node.audioMessage;
  } else if (MEDIA_TYPES.includes(String(q.mtype || '').replace('Message', ''))) {
    type = String(q.mtype).replace('Message', '').toLowerCase();
    media = node;
  } else if (typeof node.mimetype === 'string' && MEDIA_TYPES.includes(node.mimetype.split('/')[0])) {
    type = node.mimetype.split('/')[0];
    media = node;
  }

  if (!media || !type) return null;
  if (requireFlag && !looksViewOnce && media.viewOnce !== true) return null;

  return { type, media, caption: media.caption || '' };
}

function trim() {
  const now = Date.now();
  for (const [id, hit] of entries) {
    if (now - hit.storedAt > TTL_MS) entries.delete(id);
  }
  while (entries.size > MAX_ENTRIES) {
    const oldest = entries.keys().next().value;
    entries.delete(oldest);
  }
}

// Call for every incoming message; only view-once media with usable keys is kept.
function remember(raw) {
  try {
    const id = raw && raw.key && raw.key.id;
    if (!id) return;
    if (raw.key.remoteJid === 'status@broadcast') return;

    if (!raw.message && raw.key && raw.key.isViewOnce) {
      // WhatsApp told us a view-once exists but withheld its content. Logged so
      // a run tells us whether the connection is still seen as a web client.
      console.log("[vv-cache] withheld view-once " + id + " (no message, isViewOnce)");
      return;
    }

    const found = viewOnceMedia(raw, true);
    if (!found) return;
    if (!hasDownloadKeys(found.media)) {
      // A placeholder/keyless copy: log its shape so we can tell whether a
      // resend from the phone actually carried the media or not.
      console.log("[vv-cache] keyless view-once " + id + " keys=" +
        Object.keys(found.media).slice(0, 15).join("|"));
      return;
    }

    entries.set(id, { type: found.type, media: found.media, caption: found.caption, storedAt: Date.now() });
    trim();
    console.log("[vv-cache] stored " + id + " (" + found.type + "), size=" + entries.size);
  } catch {
    // never let caching break message handling
  }
}

function get(id) {
  if (!id) return null;
  const hit = entries.get(id);
  if (!hit) return null;
  if (Date.now() - hit.storedAt > TTL_MS) {
    entries.delete(id);
    return null;
  }
  return { type: hit.type, media: hit.media, caption: hit.caption };
}

function size() {
  return entries.size;
}

module.exports = { viewOnceMedia, remember, get, size };
