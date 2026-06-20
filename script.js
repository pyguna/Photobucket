document.querySelectorAll('.copy-btn').forEach((btn) => {
  let resetTimer;
  btn.addEventListener('click', () => {
    const prompt = btn.dataset.prompt || '';
    copyToClipboard(prompt);

    btn.classList.add('is-copied');
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => btn.classList.remove('is-copied'), 1800);
  });
});

function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } catch (e) {
    // clipboard unavailable; nothing more to do
  }
  document.body.removeChild(ta);
}
