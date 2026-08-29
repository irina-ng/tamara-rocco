// Envelope entry gate: click/tap opens the envelope, correct code word
// sweeps a colour wipe across the screen and unlocks the site for the
// rest of this browser session.
document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('gate-overlay');
  if (!overlay) return; // already unlocked earlier this session

  const CODE_WORD = '0425';
  const envelope = document.getElementById('gate-envelope');
  const form = document.getElementById('gate-form');
  const input = document.getElementById('gate-code');
  const error = document.getElementById('gate-error');
  const wipe = document.getElementById('gate-wipe');

  document.body.style.overflow = 'hidden';

  const openEnvelope = () => {
    if (overlay.classList.contains('is-open')) return;
    overlay.classList.add('is-open');
    setTimeout(() => input.focus(), 400);
  };

  envelope.addEventListener('click', openEnvelope);
  envelope.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openEnvelope();
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const entered = input.value.trim().toLowerCase();

    if (entered === CODE_WORD.toLowerCase()) {
      try {
        sessionStorage.setItem('tr-gate-unlocked', 'true');
      } catch (err) {
        /* ignore */
      }

      wipe.addEventListener('animationend', () => {
        document.body.style.overflow = '';
        overlay.remove();
      }, { once: true });
      wipe.classList.add('is-sweeping');
    } else {
      error.textContent = "That's not quite it — try again.";
      envelope.classList.add('is-shaking');
      setTimeout(() => envelope.classList.remove('is-shaking'), 500);
      input.select();
    }
  });
});
