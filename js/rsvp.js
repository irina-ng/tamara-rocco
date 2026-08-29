// Handles the RSVP form: client-side validation + AJAX submit to a Google
// Apps Script Web App, which appends each response as a row in a Google Sheet.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('rsvp-form');
  if (!form) return;

  const status = document.getElementById('form-status');
  const submitBtn = form.querySelector('button[type="submit"]');
  const submitLabel = submitBtn.textContent;
  const attendingRadios = form.querySelectorAll('input[name="attending"]');
  const attendingOnlyFields = form.querySelectorAll('[data-attending-only]');

  const toggleAttendingFields = () => {
    const attending = form.querySelector('input[name="attending"]:checked');
    const isYes = attending && attending.value === 'Joyfully Accepts';
    attendingOnlyFields.forEach((field) => {
      field.style.display = isYes ? '' : 'none';
    });
  };

  attendingRadios.forEach((radio) => radio.addEventListener('change', toggleAttendingFields));
  toggleAttendingFields();

  const setStatus = (message, type) => {
    status.textContent = message;
    status.className = `form-status ${type}`;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Honeypot: real guests never fill this hidden field, bots often do.
    if (form.querySelector('input[name="_honey"]').value) {
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    setStatus('Sending your RSVP...', 'loading');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setStatus('Thank you! Your RSVP has been received. 💌', 'success');
        form.reset();
        toggleAttendingFields();
      } else {
        throw new Error('Submission failed');
      }
    } catch (err) {
      setStatus(
        "Something went wrong sending your RSVP. Please try again or email us directly.",
        'error'
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = submitLabel;
    }
  });
});
