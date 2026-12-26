// 스토어 링크의 스위치. bell.html과 index.html이 함께 쓴다.
// App Store에 공개되면 아래 한 줄만 true로 바꾼다. 공개 전에는 "아직 준비 중" 한 줄이 대신 보인다.
const APP_STORE_OPEN = false;

for (const el of document.querySelectorAll('[data-app-store]')) {
  el.hidden = (el.dataset.appStore === 'open') !== APP_STORE_OPEN;
}
