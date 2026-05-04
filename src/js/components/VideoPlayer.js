// components/VideoPlayer.js
// Web component for an embedded YouTube video

import { youtubeEmbed } from '../utils/youtube.js';

class VideoPlayer extends HTMLElement {
  static get observedAttributes() {
    return ['video-id', 'start-sec', 'title', 'duration', 'type-label'];
  }

  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this.isConnected) this._render(); }

  _render() {
    const videoId    = this.getAttribute('video-id') || '';
    const startSec   = parseInt(this.getAttribute('start-sec') || '0', 10);
    const title      = this.getAttribute('title') || '';
    const duration   = this.getAttribute('duration') || '';
    const typeLabel  = this.getAttribute('type-label') || 'Video';

    this.innerHTML = `
      <div class="video-wrapper">
        <iframe
          src="${youtubeEmbed(videoId, startSec)}"
          title="${title}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          loading="lazy"
        ></iframe>
      </div>
      <div class="video-meta">
        ${duration ? `<span class="video-duration">${duration}</span>` : ''}
        <span class="video-type-label">${typeLabel}</span>
        ${title ? `<span class="video-title">${title}</span>` : ''}
      </div>
    `;
  }
}

customElements.define('video-player', VideoPlayer);
