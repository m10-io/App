// -------- Minimal reusable modal helper --------
function initModal({ dialog, openers = [], closers = [], onOpen, onClose }) {
  const dlg = typeof dialog === 'string' ? document.querySelector(dialog) : dialog;
  if (!dlg) return null; // page doesn't have this modal/partial

  const openEls = openers.map(sel => document.querySelector(sel)).filter(Boolean);
  const closeEls = closers.map(sel => document.querySelector(sel)).filter(Boolean);

  const open = () => {
    if (onOpen) onOpen(dlg);
    if (dlg.showModal) dlg.showModal();
    else dlg.setAttribute('open', ''); // super-old fallback
  };

  const close = () => {
    if (onClose) onClose(dlg);
    dlg.close ? dlg.close() : dlg.removeAttribute('open');
  };

  openEls.forEach(el => el.addEventListener('click', (e) => { e.preventDefault(); open(); }));
  closeEls.forEach(el => el.addEventListener('click', (e) => { e.preventDefault(); close(); }));

  // ESC key and click-outside to close
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  dlg.addEventListener('click', (e) => {
    const r = dlg.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) close();
  });

  return { open, close, element: dlg };
}

// -------- Register the Post Job modal (if present) --------
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('postJobForm');
  const err  = document.getElementById('errTitle');
  const titleInput = document.getElementById('jobTitle');

  const postJobModal = initModal({
    dialog:  '#postNewJobDialog',
    openers: ['#ctaPostNewJob'],                          // the CTA button/link
    closers: ['#closePostNewJobHeader', '#cancelPostNewJob'],
    onOpen:  () => { if (form) { form.reset(); err && (err.hidden = true); titleInput && titleInput.focus(); } },
    onClose: () => { if (form) { form.reset(); err && (err.hidden = true); } }
  });

  // Optional: basic validation so Submit in a <dialog method="dialog"> still checks title
  if (form) {
    form.addEventListener('submit', (e) => {
      const title = (titleInput?.value || '').trim();
      if (!title) {
        e.preventDefault();
        if (err) err.hidden = false;
        titleInput && titleInput.focus();
      }
      // if valid, <dialog> will close automatically because of method="dialog"
    });
  }
});

// -------- Edit Profile Modal (if Present) --------
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('editProfileForm');
  const err  = document.getElementById('errFirstName');
  const titleInput = document.getElementById('firstName');

  const editProfileModal = initModal({
    dialog:  '#editProfileDialog',
    openers: ['#ctaEditProfile'],                          // the CTA button/link
    closers: ['#ctaSaveProfile', '#closeEditProfileHeader'],
    onOpen:  () => { if (form) { form.reset(); err && (err.hidden = true); titleInput && titleInput.focus(); } },
    onClose: () => { if (form) { form.reset(); err && (err.hidden = true); } }
  });

  // Optional: basic validation so Submit in a <dialog method="dialog"> still checks title
  if (form) {
    form.addEventListener('submit', (e) => {
      const title = (titleInput?.value || '').trim();
      if (!title) {
        e.preventDefault();
        if (err) err.hidden = false;
        titleInput && titleInput.focus();
      }
      // if valid, <dialog> will close automatically because of method="dialog"
    });
  }
});

// -------- Add Project Modal (if Present) --------
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('addProjectForm');
  const err  = document.getElementById('errProjectTitle');
  const titleInput = document.getElementById('projectTitle');

  const addProjectModal = initModal({
  dialog:  '#addProjectDialog',
  openers: ['#ctaAddProject'],
  closers: ['#closeAddProjectHeader', '#cancelAddProject'],
  onOpen:  () => { if (form) { form.reset(); if (err) err.hidden = true; if (titleInput) titleInput.focus(); } },
  onClose: () => { if (form) { form.reset(); if (err) err.hidden = true; } }
});

    if (form) {
    form.addEventListener('submit', (e) => {
        const title = (titleInput?.value || '').trim();
        if (!title) {
        e.preventDefault();               // stop submission/auto-close
        if (err) err.hidden = false;      // show message
        if (titleInput) titleInput.focus();
        }
        // If valid and your <form method="dialog"> is set,
        // the <dialog> will auto-close on submit.
    });
   }
});

// -------- Add Dispute (if Present) --------
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('addDisputeForm');
  const err  = document.getElementById('errDisputeSubject');
  const titleInput = document.getElementById('disputeSubject');

  const addDisputeModal = initModal({
  dialog:  '#addDisputeDialog',
  openers: ['#ctaAddDispute'],
  closers: ['#closeAddDisputeHeader', '#cancelAddDispute'],
  onOpen:  () => { if (form) { form.reset(); if (err) err.hidden = true; if (titleInput) titleInput.focus(); } },
  onClose: () => { if (form) { form.reset(); if (err) err.hidden = true; } }
});

    if (form) {
    form.addEventListener('submit', (e) => {
        const title = (titleInput?.value || '').trim();
        if (!title) {
        e.preventDefault();               // stop submission/auto-close
        if (err) err.hidden = false;      // show message
        if (titleInput) titleInput.focus();
        }
        // If valid and your <form method="dialog"> is set,
        // the <dialog> will auto-close on submit.
    });
   }
});

// -------- Add Dispute (if Present) --------
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('editJobForm');
  const err  = document.getElementById('errEditJobTitle');
  const titleInput = document.getElementById('editJobTitle');

  const editJobModal = initModal({
  dialog:  '#editJobDialog',
  openers: ['#ctaEditJob'],
  closers: ['#closeEditJobHeader', '#cancelEditJob'],
  onOpen:  () => { if (form) { form.reset(); if (err) err.hidden = true; if (titleInput) titleInput.focus(); } },
  onClose: () => { if (form) { form.reset(); if (err) err.hidden = true; } }
});

    if (form) {
    form.addEventListener('submit', (e) => {
        const title = (titleInput?.value || '').trim();
        if (!title) {
        e.preventDefault();               // stop submission/auto-close
        if (err) err.hidden = false;      // show message
        if (titleInput) titleInput.focus();
        }
        // If valid and your <form method="dialog"> is set,
        // the <dialog> will auto-close on submit.
    });
   }
});

// -------- View Proposal (if Present) --------
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('addProposalForm');
  const err  = document.getElementById('errProposalTitle');
  const titleInput = document.getElementById('proposalTitle"');

  const viewProposalModal = initModal({
  dialog:  '#addProposalDialog',
  openers: ['#ctaViewProposal'],
  closers: ['#closeAddProposalHeader', '#cancelAddProposal'],
  onOpen:  () => { if (form) { form.reset(); if (err) err.hidden = true; if (titleInput) titleInput.focus(); } },
  onClose: () => { if (form) { form.reset(); if (err) err.hidden = true; } }
});

    if (form) {
    form.addEventListener('submit', (e) => {
        const title = (titleInput?.value || '').trim();
        if (!title) {
        e.preventDefault();               // stop submission/auto-close
        if (err) err.hidden = false;      // show message
        if (titleInput) titleInput.focus();
        }
        // If valid and your <form method="dialog"> is set,
        // the <dialog> will auto-close on submit.
    });
   }
});s