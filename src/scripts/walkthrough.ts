// Show one walkthrough step at a time. Without JavaScript every step stays visible.
const buttons = document.querySelectorAll<HTMLButtonElement>('[data-step]');
const panels = document.querySelectorAll<HTMLElement>('[data-panel]');

function show(step: string) {
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.step === step)));
  panels.forEach((p) => (p.hidden = p.dataset.panel !== step));
}

buttons.forEach((b) => b.addEventListener('click', () => show(b.dataset.step!)));
if (buttons.length) show('0');
