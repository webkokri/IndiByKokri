// Lets the TV screen pause the radio so two audio sessions never play at once.
let pauseRadioHandler: (() => void) | null = null;

export function registerRadioPause(handler: (() => void) | null) {
  pauseRadioHandler = handler;
}

export function pauseRadio() {
  try {
    pauseRadioHandler?.();
  } catch (e) {
    console.warn('Could not pause radio:', e);
  }
}
