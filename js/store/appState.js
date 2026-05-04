// store/appState.js
// Lightweight reactive state for selected topic

const listeners = new Set();

export const appState = {
  selectedTopicId: null,
};

export function setSelectedTopic(topicId) {
  appState.selectedTopicId = topicId;
  listeners.forEach(fn => fn(appState));
}

export function onStateChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn); // returns unsubscribe
}
