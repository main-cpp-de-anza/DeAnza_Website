// Runs before every test file (see vite.config.js `test.setupFiles`).
import '@testing-library/jest-dom/vitest'

// jsdom does not implement scrolling; the chatbot and header call this.
Element.prototype.scrollIntoView = function scrollIntoView() {}
window.scrollTo = () => {}
