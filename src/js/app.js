// app.js
// Bootstrap: mounts the skill tree and wires up content rendering

import { courseData, findTopic } from './store/courseData.js';
import { onStateChange } from './store/appState.js';
import './components/SkillTree.js';
import './components/TopicView.js';

function init() {
  // 1. Mount the skill tree
  const container = document.getElementById('skill-tree-container');
  const tree = document.createElement('skill-tree');
  container.appendChild(tree);

  // 2. Set the course title
  const titleEl = document.getElementById('course-title');
  if (titleEl) titleEl.textContent = courseData.title;

  // 3. React to topic selection
  onStateChange(state => {
    renderContent(state.selectedTopicId);
  });
}

function renderContent(topicId) {
  const contentInner = document.getElementById('content-inner');
  if (!contentInner) return;

  if (!topicId) {
    contentInner.innerHTML = `
      <div id="welcome-screen">
        <div class="welcome-glyph">⬡</div>
        <h1>Selecciona un tema</h1>
        <p>Elige un módulo del árbol de habilidades para comenzar</p>
      </div>
    `;
    return;
  }

  const topic = findTopic(topicId);
  if (!topic) return;

  // Clear and create fresh topic-view
  contentInner.innerHTML = '';
  const view = document.createElement('topic-view');
  contentInner.appendChild(view);
  view.setTopic(topic);

  // Scroll content to top
  const contentArea = document.getElementById('content-area');
  if (contentArea) contentArea.scrollTop = 0;
}

init();
