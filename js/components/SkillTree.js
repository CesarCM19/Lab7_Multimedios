// components/SkillTree.js
// Web component that renders the full skill tree from course data

import { courseData } from '../store/courseData.js';
import { onStateChange } from '../store/appState.js';
import './SkillNode.js';

class SkillTree extends HTMLElement {
  constructor() {
    super();
    this._unsubscribe = null;
  }

  connectedCallback() {
    this._render();
    // Subscribe to state changes to highlight active node
    this._unsubscribe = onStateChange(state => {
      this._updateActiveNode(state.selectedTopicId);
    });
  }

  disconnectedCallback() {
    if (this._unsubscribe) this._unsubscribe();
  }

  _render() {
    const phases = courseData.phases;

    this.innerHTML = phases.map((phase, phaseIdx) => `
      <div class="phase-block" data-phase="${phase.id}">
        <div class="phase-header">
          <span class="phase-number">F${phaseIdx + 1}</span>
          <span class="phase-label">${phase.label}</span>
          <div class="phase-divider"></div>
        </div>
        <div class="nodes-grid">
          ${phase.topics.map(topic => `
            <skill-node
              topic-id="${topic.id}"
              icon="${topic.icon}"
              label="${topic.label}"
            ></skill-node>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  _updateActiveNode(activeId) {
    // Remove active from all
    this.querySelectorAll('skill-node').forEach(node => {
      node.removeAttribute('active');
    });

    if (!activeId) return;

    // Set active on matching node
    const target = this.querySelector(`skill-node[topic-id="${activeId}"]`);
    if (target) target.setAttribute('active', '');
  }
}

customElements.define('skill-tree', SkillTree);
