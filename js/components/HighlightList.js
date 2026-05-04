// components/HighlightList.js
// Web component for rendering a list of video highlights

class HighlightList extends HTMLElement {
  connectedCallback() { this._render(); }

  /**
   * Set highlights data and re-render.
   * @param {Array<{time: string, timeSec?: number, title: string, desc?: string}>} highlights
   * @param {string} videoId - YouTube video ID to link highlights
   */
  setData(highlights = [], videoId = '') {
    this._highlights = highlights;
    this._videoId = videoId;
    this._render();
  }

  _render() {
    const highlights = this._highlights || [];
    const videoId    = this._videoId || '';

    if (!highlights.length) {
      this.innerHTML = `<p class="empty-state">No hay highlights para este tema.</p>`;
      return;
    }

    this.innerHTML = `
      <div class="highlights-grid">
        ${highlights.map(h => `
          <div
            class="highlight-item"
            role="button"
            tabindex="0"
            data-sec="${h.timeSec ?? 0}"
            data-vid="${videoId}"
            title="Ir al minuto ${h.time}"
          >
            <span class="highlight-timestamp">${h.time}</span>
            <div class="highlight-info">
              <div class="highlight-title">${h.title}</div>
              ${h.desc ? `<div class="highlight-desc">${h.desc}</div>` : ''}
            </div>
            <span class="highlight-arrow">›</span>
          </div>
        `).join('')}
      </div>
    `;

    // Listen for clicks to dispatch custom event
    this.querySelectorAll('.highlight-item').forEach(item => {
      const handler = () => {
        const sec = parseInt(item.dataset.sec, 10);
        const vid = item.dataset.vid;
        this.dispatchEvent(new CustomEvent('highlight-selected', {
          bubbles: true,
          detail: { videoId: vid, startSec: sec },
        }));
      };
      item.addEventListener('click', handler);
      item.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); }
      });
    });
  }
}

customElements.define('highlight-list', HighlightList);
