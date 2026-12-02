// Keep quick clicks down long enough for the cartridge to sample the joypad.
for (const button of document.querySelectorAll('.pad button[data-input]')) {
  let started = 0, pointer = null, releaseTimer;
  function press() {
    if (!emulator) return;
    clearTimeout(releaseTimer);
    started = performance.now();
    emulator['setJoyp' + button.dataset.input](true);
    button.classList.add('held');
  }
  function release() {
    clearTimeout(releaseTimer);
    emulator?.['setJoyp' + button.dataset.input](false);
    button.classList.remove('held');
    pointer = null;
  }
  function finish() {
    clearTimeout(releaseTimer);
    releaseTimer = setTimeout(release, Math.max(0, 110 - (performance.now() - started)));
  }
  button.onpointerdown = e => {
    if (e.button !== 0 || pointer !== null) return;
    pointer = e.pointerId;
    button.setPointerCapture(pointer);
    press();
  };
  button.onpointerup = e => { if (e.pointerId === pointer) { pointer = null; finish(); } };
  button.onpointercancel = release;
  button.onlostpointercapture = e => { if (e.pointerId === pointer) release(); };
  button.onclick = e => { if (!e.detail) { press(); finish(); } };
  window.addEventListener('blur', release);
}
