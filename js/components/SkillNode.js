// components/SkillNode.js
// Web component for a single skill/topic node in the grid

import { setSelectedTopic } from '../store/appState.js';

class SkillNode extends HTMLElement {
  static get observedAttributes() {
    return ['topic-id', 'icon', 'label', 'active', 'completed'];
  }

  constructor() {
    super();
  }

  connectedCallback() {
    this._render();
    this._addListeners();
  }

  attributeChangedCallback() {
    if (this.isConnected) {
      this._render();
      this._addListeners();
    }
  }

  _render() {
    const icon      = this.getAttribute('icon') || '📦';
    const label     = this.getAttribute('label') || '';
    const isActive  = this.hasAttribute('active');
    const isDone    = this.hasAttribute('completed');

    let classes = 'node-inner';
    if (isActive) classes += ' active';
    if (isDone)   classes += ' completed';

    this.innerHTML = `
      <div class="${classes}" role="button" tabindex="0" aria-label="${label}">
        <span class="node-check" aria-hidden="true">✓</span>
        <span class="node-icon" aria-hidden="true">${icon}</span>
        <span class="node-label">${label}</span>
      </div>
    `;
  }

  _addListeners() {
    const inner = this.querySelector('.node-inner');
    if (!inner) return;

    const id = this.getAttribute('topic-id');

    inner.addEventListener('click', () => {
      setSelectedTopic(id);
    });

    inner.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setSelectedTopic(id);
      }
    });
  }

  setActive(active) {
    if (active) {
      this.setAttribute('active', '');
    } else {
      this.removeAttribute('active');
    }
  }
}

customElements.define('skill-node', SkillNode);
