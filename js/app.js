(() => {
  // When hosted on GitHub Pages, talk to the Render backend; locally, use relative path.
  const RENDER_BACKEND = 'https://contact-book-task3.onrender.com';
  const API_BASE = window.location.hostname.includes('github.io')
    ? `${RENDER_BACKEND}/api/contacts`
    : '/api/contacts';
  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  /** @type {Array<object>} the full contact list as last fetched from the server */
  let allContacts = [];
  let currentLetter = null;
  let currentSearch = '';
  let pendingDeleteId = null;

  // ---- element refs ----
  const cardsContainer = document.getElementById('cardsContainer');
  const railLetters = document.getElementById('railLetters');
  const statusLine = document.getElementById('statusLine');
  const searchInput = document.getElementById('searchInput');
  const toast = document.getElementById('toast');

  const modalOverlay = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalTab = document.getElementById('modalTab');
  const contactForm = document.getElementById('contactForm');
  const formError = document.getElementById('formError');
  const contactIdField = document.getElementById('contactId');
  const fieldName = document.getElementById('fieldName');
  const fieldEmail = document.getElementById('fieldEmail');
  const fieldPhone = document.getElementById('fieldPhone');
  const fieldAddress = document.getElementById('fieldAddress');
  const fieldNotes = document.getElementById('fieldNotes');
  const fieldFavorite = document.getElementById('fieldFavorite');

  const confirmOverlay = document.getElementById('confirmOverlay');
  const confirmBody = document.getElementById('confirmBody');

  // ---- helpers ----
  const escapeHtml = (str = '') =>
    str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const showToast = (message, type = 'success') => {
    toast.textContent = message;
    toast.className = `toast is-visible is-${type}`;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  };

  const setStatus = (text) => {
    statusLine.textContent = text;
  };

  // ---- API calls ----
  const api = {
    async list(search) {
      const url = search ? `${API_BASE}?search=${encodeURIComponent(search)}` : API_BASE;
      const res = await fetch(url);
      const body = await res.json();
      if (!res.ok || !body.success) throw new Error(body.message || 'Failed to load contacts');
      return body.data;
    },
    async create(payload) {
      const res = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      if (!res.ok || !body.success) throw new Error(body.message || 'Failed to create contact');
      return body.data;
    },
    async update(id, payload) {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      if (!res.ok || !body.success) throw new Error(body.message || 'Failed to update contact');
      return body.data;
    },
    async remove(id) {
      const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
      const body = await res.json();
      if (!res.ok || !body.success) throw new Error(body.message || 'Failed to delete contact');
    },
  };

  // ---- rendering ----
  const renderRail = () => {
    const present = new Set(allContacts.map((c) => (c.name?.[0] || '#').toUpperCase()));

    railLetters.innerHTML = ALPHABET.map((letter) => {
      const isActive = present.has(letter);
      const isCurrent = currentLetter === letter;
      const classes = ['rail__letter'];
      if (isActive) classes.push('is-active');
      if (isCurrent) classes.push('is-current');
      return `<button type="button" class="${classes.join(' ')}" data-letter="${letter}" ${
        isActive ? '' : 'disabled tabindex="-1"'
      } aria-label="Jump to ${letter}">${letter}</button>`;
    }).join('');
  };

  const renderCards = () => {
    let visible = allContacts;

    if (currentLetter) {
      visible = visible.filter((c) => (c.name?.[0] || '').toUpperCase() === currentLetter);
    }

    if (allContacts.length === 0) {
      cardsContainer.innerHTML = `
        <div class="empty-state">
          <h2>Your card file is empty</h2>
          <p>Add your first contact to start filling the drawer.</p>
        </div>`;
      return;
    }

    if (visible.length === 0) {
      cardsContainer.innerHTML = `
        <div class="empty-state">
          <h2>No matches</h2>
          <p>Nothing here for that letter or search — try clearing the filter.</p>
        </div>`;
      return;
    }

    cardsContainer.innerHTML = visible
      .map((contact) => {
        const initial = (contact.name?.[0] || '?').toUpperCase();
        return `
        <article class="card" data-id="${contact._id}" data-letter="${initial}">
          <div class="card__tab">${initial}</div>
          <div class="card__top">
            <h3 class="card__name">${escapeHtml(contact.name)}</h3>
            <button type="button" class="card__star ${contact.favorite ? 'is-favorite' : ''}"
              data-action="favorite" data-id="${contact._id}"
              aria-label="${contact.favorite ? 'Unmark favorite' : 'Mark as favorite'}">
              ${contact.favorite ? '★' : '☆'}
            </button>
          </div>
          <p class="card__field">
            <span class="card__field-label">Email</span>
            <span class="card__field-value">${escapeHtml(contact.email)}</span>
          </p>
          <p class="card__field">
            <span class="card__field-label">Phone</span>
            <span class="card__field-value">${escapeHtml(contact.phone)}</span>
          </p>
          ${
            contact.address
              ? `<p class="card__field"><span class="card__field-label">Address</span><span class="card__field-value">${escapeHtml(
                  contact.address
                )}</span></p>`
              : ''
          }
          ${contact.notes ? `<p class="card__notes">"${escapeHtml(contact.notes)}"</p>` : ''}
          <div class="card__actions">
            <button type="button" class="btn btn--ghost" data-action="edit" data-id="${contact._id}">Edit</button>
            <button type="button" class="btn btn--ghost" data-action="delete" data-id="${contact._id}">Delete</button>
          </div>
        </article>`;
      })
      .join('');
  };

  const renderStatus = () => {
    const count = allContacts.length;
    if (currentSearch) {
      setStatus(`${count} result${count === 1 ? '' : 's'} for "${currentSearch}"`);
    } else {
      setStatus(`${count} contact${count === 1 ? '' : 's'} in your file`);
    }
  };

  // ---- data flow ----
  const loadContacts = async () => {
    setStatus('Loading your card file…');
    try {
      allContacts = await api.list(currentSearch);
      renderRail();
      renderCards();
      renderStatus();
    } catch (err) {
      cardsContainer.innerHTML = `
        <div class="empty-state">
          <h2>Couldn't reach the database</h2>
          <p>${escapeHtml(err.message)} — make sure MongoDB is running and try again.</p>
        </div>`;
      setStatus('');
    }
  };

  // ---- modal: add / edit ----
  const openModal = (contact = null) => {
    contactForm.reset();
    formError.textContent = '';

    if (contact) {
      modalTitle.textContent = 'Edit contact';
      modalTab.textContent = (contact.name?.[0] || '?').toUpperCase();
      contactIdField.value = contact._id;
      fieldName.value = contact.name;
      fieldEmail.value = contact.email;
      fieldPhone.value = contact.phone;
      fieldAddress.value = contact.address || '';
      fieldNotes.value = contact.notes || '';
      fieldFavorite.checked = Boolean(contact.favorite);
    } else {
      modalTitle.textContent = 'New contact';
      modalTab.textContent = '+';
      contactIdField.value = '';
    }

    modalOverlay.classList.add('is-open');
    fieldName.focus();
  };

  const closeModal = () => {
    modalOverlay.classList.remove('is-open');
  };

  const submitForm = async (event) => {
    event.preventDefault();
    formError.textContent = '';

    const payload = {
      name: fieldName.value.trim(),
      email: fieldEmail.value.trim(),
      phone: fieldPhone.value.trim(),
      address: fieldAddress.value.trim(),
      notes: fieldNotes.value.trim(),
      favorite: fieldFavorite.checked,
    };

    const id = contactIdField.value;

    try {
      if (id) {
        await api.update(id, payload);
        showToast('Contact updated', 'success');
      } else {
        await api.create(payload);
        showToast('Contact added', 'success');
      }
      closeModal();
      await loadContacts();
    } catch (err) {
      formError.textContent = err.message;
    }
  };

  // ---- delete confirmation ----
  const openConfirm = (id, name) => {
    pendingDeleteId = id;
    confirmBody.textContent = `"${name}" will be removed from your file for good.`;
    confirmOverlay.classList.add('is-open');
  };

  const closeConfirm = () => {
    pendingDeleteId = null;
    confirmOverlay.classList.remove('is-open');
  };

  const confirmDelete = async () => {
    if (!pendingDeleteId) return;
    try {
      await api.remove(pendingDeleteId);
      showToast('Contact deleted', 'success');
      closeConfirm();
      await loadContacts();
    } catch (err) {
      showToast(err.message, 'error');
      closeConfirm();
    }
  };

  // ---- favorite toggle ----
  const toggleFavorite = async (id) => {
    const contact = allContacts.find((c) => c._id === id);
    if (!contact) return;
    try {
      await api.update(id, { ...contact, favorite: !contact.favorite });
      await loadContacts();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  // ---- event wiring ----
  document.getElementById('newContactBtn').addEventListener('click', () => openModal());
  document.getElementById('cancelBtn').addEventListener('click', closeModal);
  document.getElementById('confirmCancelBtn').addEventListener('click', closeConfirm);
  document.getElementById('confirmDeleteBtn').addEventListener('click', confirmDelete);
  contactForm.addEventListener('submit', submitForm);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  confirmOverlay.addEventListener('click', (e) => {
    if (e.target === confirmOverlay) closeConfirm();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeConfirm();
    }
  });

  cardsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    const contact = allContacts.find((c) => c._id === id);

    if (action === 'edit' && contact) openModal(contact);
    if (action === 'delete' && contact) openConfirm(id, contact.name);
    if (action === 'favorite') toggleFavorite(id);
  });

  railLetters.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-letter]');
    if (!btn || btn.disabled) return;
    const letter = btn.dataset.letter;
    currentLetter = currentLetter === letter ? null : letter;
    renderRail();
    renderCards();

    if (currentLetter) {
      const firstMatch = cardsContainer.querySelector(`.card[data-letter="${currentLetter}"]`);
      if (firstMatch) {
        firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstMatch.classList.add('is-highlighted');
        setTimeout(() => firstMatch.classList.remove('is-highlighted'), 1400);
      }
    }
  });

  let searchDebounce;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => {
      currentSearch = searchInput.value.trim();
      currentLetter = null;
      loadContacts();
    }, 280);
  });

  // ---- boot ----
  loadContacts();
})();
