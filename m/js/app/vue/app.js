// Optional mount. Add <div id="app"></div> on a page that needs Vue.
// Use the Vue build already exposed by pre.js so this file does not bundle Vue again.
const mountEl = document.querySelector('#app');

if (mountEl && window.Vue) {
  window.Vue.createApp({}).mount(mountEl);
}
