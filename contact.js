document.querySelectorAll('.copy-email').forEach((button) => {
  button.addEventListener('click', async () => {
    const email = button.dataset.email;
    const originalLabel = button.textContent;

    try {
      await navigator.clipboard.writeText(email);
      button.textContent = 'Email copied ✓';
      button.setAttribute('aria-label', `${email} copied to clipboard`);
    } catch {
      window.prompt('Copy this email address:', email);
      button.textContent = 'Email shown';
    }

    window.setTimeout(() => {
      button.textContent = originalLabel;
      button.setAttribute('aria-label', `Copy ${email}`);
    }, 2400);
  });
});
