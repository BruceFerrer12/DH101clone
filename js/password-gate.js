(function () {
  'use strict';

  const form = document.getElementById('password-gate-form');
  if (!form) return;

  const passwordInput = document.getElementById('site-password');
  const passwordError = document.getElementById('password-error');
  const passwordGate = document.getElementById('password-gate');
  const siteContent = document.getElementById('site-content');
  const revealAnswerButton = document.getElementById('password-reveal-answer');
  const revealedAnswer = document.getElementById('password-revealed-answer');
  const acceptedPasswords = new Set([
    'AI',
    'Ai',
    'ai',
    'Artificial intelligence',
    'ARTIFICIAL INTELLIGENCE',
    'artificial Intelligence',
    'artificial intellegence'
  ]);
  let failedAttempts = 0;

  const accessGranted = localStorage.getItem('dh101SiteAccess') === 'granted'
    || sessionStorage.getItem('dh101SiteAccess') === 'granted';

  if (accessGranted) {
    localStorage.setItem('dh101SiteAccess', 'granted');
    passwordGate.hidden = true;
    siteContent.hidden = false;
    return;
  }

  revealAnswerButton.addEventListener('click', () => {
    revealedAnswer.textContent = 'AI';
    revealedAnswer.hidden = false;
    revealAnswerButton.hidden = true;
  });

  form.addEventListener('submit', event => {
    event.preventDefault();

    if (!acceptedPasswords.has(passwordInput.value)) {
      failedAttempts += 1;
      if (failedAttempts >= 2) {
        revealAnswerButton.hidden = false;
      }
      passwordError.textContent = 'ACCESS DENIED // PASSWORD NOT RECOGNIZED';
      passwordInput.setAttribute('aria-invalid', 'true');
      passwordInput.focus();
      return;
    }

    localStorage.setItem('dh101SiteAccess', 'granted');
    passwordError.textContent = '';
    passwordInput.removeAttribute('aria-invalid');
    passwordGate.hidden = true;
    siteContent.hidden = false;
  });
})();
