// components/TopicView.js
// Web component that displays full topic content (video + highlights + chapters)

import './VideoPlayer.js';
import './HighlightList.js';
import './ChapterList.js';

class TopicView extends HTMLElement {
  connectedCallback() {
    if (this._topicData) this._render();
  }

  /**
   * Set the topic data object and render.
   * @param {object} topic
   */
  setTopic(topic) {
    this._topicData = topic;
    this._render();
  }

  _render() {
    const t = this._topicData;
    if (!t) return;

    const hasChapters   = t.chapters && t.chapters.length > 0;
    const hasHighlights = t.highlights && t.highlights.length > 0;

    this.innerHTML = `
      <div class="topic-header">
        <div>
          <div class="topic-meta">
            <span class="topic-phase-tag">${t.phaseLabel}</span>
            <span class="topic-num-tag">#${t.id}</span>
          </div>
          <h1 class="topic-title">${t.title}</h1>
          ${t.description ? `<p style="margin-top:8px;font-size:13px;color:var(--text-3);max-width:560px;">${t.description}</p>` : ''}
        </div>
        <div class="topic-icon-large" aria-hidden="true">${t.icon}</div>
      </div>

      <div class="content-sections">

        <!-- Main Video -->
        <div class="section-block">
          <div class="section-block-header">
            <span class="block-icon">▶</span>
            <span class="section-block-title">Video Completo</span>
            ${t.mainVideo?.duration ? `<span class="section-block-badge">${t.mainVideo.duration}</span>` : ''}
          </div>
          <video-player
            video-id="${t.mainVideo?.youtubeId || ''}"
            title="${t.mainVideo?.title || t.title}"
            duration="${t.mainVideo?.duration || ''}"
            type-label="Tema completo"
            id="main-player"
          ></video-player>
        </div>

        <!-- Highlights -->
        ${hasHighlights ? `
          <div class="section-block">
            <div class="section-block-header">
              <span class="block-icon">⚑</span>
              <span class="section-block-title">Highlights</span>
              <span class="section-block-badge">${t.highlights.length} puntos clave</span>
            </div>
            <highlight-list id="main-highlights"></highlight-list>
          </div>
        ` : ''}

        <!-- Chapters (optional) -->
        ${hasChapters ? `
          <div class="section-block">
            <div class="section-block-header">
              <span class="block-icon">≡</span>
              <span class="section-block-title">Capítulos</span>
              <span class="section-block-badge">${t.chapters.length} capítulos</span>
            </div>
            <chapter-list id="main-chapters"></chapter-list>
          </div>
        ` : ''}

      </div>
    `;

    // Initialize sub-components with data
    if (hasHighlights) {
      const hl = this.querySelector('#main-highlights');
      hl.setData(t.highlights, t.mainVideo?.youtubeId || '');

      // Handle highlight selection: seek main player
      hl.addEventListener('highlight-selected', (e) => {
        const { videoId, startSec } = e.detail;
        const player = this.querySelector('#main-player');
        if (player) {
          player.setAttribute('video-id', videoId);
          player.setAttribute('start-sec', startSec);
        }
        // Scroll to top of player
        this.querySelector('#main-player')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    if (hasChapters) {
      const cl = this.querySelector('#main-chapters');
      cl.setData(t.chapters);
    }
  }
}

customElements.define('topic-view', TopicView);
