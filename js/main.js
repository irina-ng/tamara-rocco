// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });

    links.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => links.classList.remove('open'));
    });
  }

  // Countdown to the wedding date
  const countdown = document.querySelector('[data-countdown]');
  if (countdown) {
    const weddingDate = new Date(countdown.dataset.countdown).getTime();

    const update = () => {
      const now = Date.now();
      const diff = weddingDate - now;

      const days = countdown.querySelector('[data-days]');
      const hours = countdown.querySelector('[data-hours]');
      const minutes = countdown.querySelector('[data-minutes]');
      const seconds = countdown.querySelector('[data-seconds]');

      if (diff <= 0) {
        days.textContent = '0';
        hours.textContent = '0';
        minutes.textContent = '0';
        if (seconds) seconds.textContent = '0';
        return;
      }

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);

      days.textContent = d;
      hours.textContent = h;
      minutes.textContent = m;
      if (seconds) seconds.textContent = s;
    };

    update();
    setInterval(update, 1000);
  }
});
