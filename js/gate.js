// Envelope entry gate: click/tap opens the envelope, correct code word
// morphs a circular mask out from the envelope to cover the screen, then
// (on the homepage) shrinks the same circle back down to reveal the page.
// Unlocks the site for the rest of this browser session.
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

      const isHome = /(^|\/)(index\.html)?$/.test(window.location.pathname);

      const envRect = envelope.getBoundingClientRect();
      const cx = envRect.left + envRect.width / 2;
      const cy = envRect.top + envRect.height / 2;
      const maxRadius = Math.hypot(
        Math.max(cx, window.innerWidth - cx),
        Math.max(cy, window.innerHeight - cy)
      );
      const origin = `${cx}px ${cy}px`;

      wipe.style.transition = 'none';
      wipe.style.clipPath = `circle(0px at ${origin})`;
      // Force layout so the next clip-path change transitions instead of
      // jumping straight to its target.
      wipe.getBoundingClientRect();
      wipe.style.transition = '';

      wipe.addEventListener('transitionend', function onCover() {
        wipe.removeEventListener('transitionend', onCover);

        if (!isHome) {
          window.location.href = 'index.html';
          return;
        }

        envelope.style.visibility = 'hidden';
        form.style.visibility = 'hidden';

        requestAnimationFrame(() => {
          wipe.style.clipPath = `circle(0px at ${origin})`;
          wipe.addEventListener('transitionend', function onReveal() {
            wipe.removeEventListener('transitionend', onReveal);
            document.body.style.overflow = '';
            overlay.remove();
          }, { once: true });
        });
      }, { once: true });

      requestAnimationFrame(() => {
        wipe.style.clipPath = `circle(${maxRadius}px at ${origin})`;
      });
    } else {
      error.textContent = "That's not quite it — try again.";
      envelope.classList.add('is-shaking');
      setTimeout(() => envelope.classList.remove('is-shaking'), 500);
      input.select();
    }
  });
});
