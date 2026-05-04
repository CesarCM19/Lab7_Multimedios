// utils/youtube.js

/**
 * Build a YouTube embed URL, optionally starting at a given second.
 * @param {string} videoId
 * @param {number} [startSec=0]
 * @returns {string}
 */
export function youtubeEmbed(videoId, startSec = 0) {
  const params = new URLSearchParams({
    rel: 0,
    modestbranding: 1,
    ...(startSec ? { start: startSec } : {}),
  });
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params}`;
}

/**
 * Build a YouTube watch URL with optional timestamp for display links.
 * @param {string} videoId
 * @param {number} [startSec=0]
 */
export function youtubeWatch(videoId, startSec = 0) {
  return `https://www.youtube.com/watch?v=${videoId}${startSec ? `&t=${startSec}s` : ''}`;
}
