// components/ChapterList.js
// Web component for accordion-style chapter list with embedded videos

import { youtubeEmbed } from '../utils/youtube.js';

class ChapterList extends HTMLElement {
  connectedCallback() { this._render(); }

  /**
   * @param {Array} chapters
   */
  setData(chapters = []) {
    this._chapters = chapters;
    this._render();
  }

  _render() {
    const chapters = this._chapters || [];
    if (!chapters.length) {
      this.innerHTML = '';
      return;
    }

    this.innerHTML = `
      <div class="chapters-list">
        ${chapters.map((ch, i) => `
          <div class="chapter-item" data-id="${ch.id}">
            <button class="chapter-header-btn" type="button" aria-expanded="false">
              <span class="chapter-num">${String(i + 1).padStart(2, '0')}</span>
              <div class="chapter-info">
                <span class="chapter-title">${ch.title}</span>
                <span class="chapter-subtitle">${ch.subtitle || ''}</span>
              </div>
              ${ch.duration ? `<span class="chapter-count">${ch.duration}</span>` : ''}
              <span class="chapter-toggle">›</span>
            </button>
            <div class="chapter-highlights-wrap">
              ${ch.videoId ? `
                <div class="chapter-video">
                  <div class="video-wrapper" style="padding-bottom:56.25%;position:relative;height:0;background:#000;">
                    <iframe
                      src="${youtubeEmbed(ch.videoId)}"
                      title="${ch.title}"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowfullscreen loading="lazy"
                      style="position:absolute;top:0;left:0;width:100%;height:100%;border:none;"
                    ></iframe>
                  </div>
                </div>
              ` : ''}
              ${ch.highlights && ch.highlights.length ? `
                <div class="chapter-highlights">
                  ${ch.highlights.map(h => `
                    <div class="chapter-hl-item" role="button" tabindex="0">
                      <span class="chapter-hl-ts">${h.time}</span>
                      <span class="chapter-hl-title">${h.title}</span>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Accordion toggle
    this.querySelectorAll('.chapter-header-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.chapter-item');
        const isOpen = item.classList.contains('open');
        // Close all
        this.querySelectorAll('.chapter-item').forEach(i => {
          i.classList.remove('open');
          i.querySelector('.chapter-header-btn').setAttribute('aria-expanded', 'false');
        });
        // Toggle clicked
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }
}

customElements.define('chapter-list', ChapterList);
