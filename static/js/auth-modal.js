// ===== Auth modals: login + signup =====
(() => {
  // Guard: if the partial isn’t on this page, do nothing.
  const hasAnyAuth = document.getElementById('loginDialog') || document.getElementById('signupDialog');
  if (!hasAnyAuth || typeof window.initModal !== 'function') return;

  // ---- Login dialog
  const loginEmail    = document.getElementById('loginEmail');
  const loginPassword = document.getElementById('loginPassword');

  const login = window.initModal({
    dialog:  '#loginDialog',
    openers: ['#navLogin'],
    closers: ['#closeLogin', '#cancelLogin'],
    onOpen:  () => { loginEmail && loginEmail.focus(); }
  });

  // ---- Signup dialog
  const signupName    = document.getElementById('signupName');

  const signup = window.initModal({
    dialog:  '#signupDialog',
    openers: ['#navSignup'],
    closers: ['#closeSignup', '#cancelSignup'],
    onOpen:  () => { signupName && signupName.focus(); }
  });

  // ---- Switch links (Login ↔︎ Signup)
  const toSignup = document.getElementById('switchToSignup');
  const toLogin  = document.getElementById('switchToLogin');

  toSignup && toSignup.addEventListener('click', (e) => {
    e.preventDefault();
    login && login.close();
    signup && signup.open();
  });

  toLogin && toLogin.addEventListener('click', (e) => {
    e.preventDefault();
    signup && signup.close();
    login && login.open();
  });

  // ---- Optional: light validation (block empty submits)
  const loginForm  = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  loginForm && loginForm.addEventListener('submit', (e) => {
    if (!loginEmail?.value.trim() || !loginPassword?.value.trim()) e.preventDefault();
    // TODO: hook real API; on success -> login.close();
  });

  signupForm && signupForm.addEventListener('submit', (e) => {
    const email = document.getElementById('signupEmail')?.value.trim();
    const pwd   = document.getElementById('signupPassword')?.value.trim();
    const name  = signupName?.value.trim();
    if (!name || !email || !pwd) e.preventDefault();
    // TODO: hook real API; on success -> signup.close();
  });
})();
