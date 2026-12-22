(function () {
  'use strict';

  const KEYS = {
    CONFIG: 'proskill_academy_config_v4',
    LEADS: 'proskill_academy_leads_v1',
    FIREBASE: 'proskill_academy_firebase_v3'
  };

  const DEFAULT_COURSES = [
    { id: 'excel', name: 'MS Excel Mastery', duration: '6 Weeks' },
    { id: 'powerquery', name: 'Power Query', duration: '3 Weeks' },
    { id: 'dbms', name: 'DBMS', duration: '4 Weeks' },
    { id: 'sql', name: 'SQL', duration: '5 Weeks' },
    { id: 'powerbi', name: 'Power BI', duration: '6 Weeks' },
    { id: 'python', name: 'Python Programming', duration: '8 Weeks' },
    { id: 'ai', name: 'Expert In AI', duration: '4 Weeks' },
    { id: 'combo', name: 'All-7 Master Combo Bundle', duration: '4–5 Months Complete Track' }
  ];

  const PROMO_BASE_URL = new URL('promo/', window.location.href).href;

  const state = {
    adminPin: '2001',
    leads: [],
    firebaseConfig: null,
    db: null,
    unlocked: false
  };

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const t = $('leadsToast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add('hidden'), 3000);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizePhone(raw) {
    const digits = String(raw || '').replace(/\D/g, '');
    return digits.length > 10 ? digits.slice(-10) : digits;
  }

  function encodeBase64Json(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function loadLocalData() {
    try {
      const cfg = JSON.parse(localStorage.getItem(KEYS.CONFIG) || 'null');
      if (cfg && cfg.adminPin) state.adminPin = String(cfg.adminPin);
      const savedLeads = JSON.parse(localStorage.getItem(KEYS.LEADS) || '[]');
      if (Array.isArray(savedLeads)) state.leads = savedLeads;
      const savedFb = JSON.parse(localStorage.getItem(KEYS.FIREBASE) || 'null');
      if (savedFb && savedFb.apiKey) state.firebaseConfig = savedFb;
    } catch (_err) {
      // Ignore storage errors
    }
  }

  function saveLeadsLocal() {
    localStorage.setItem(KEYS.LEADS, JSON.stringify(state.leads));
  }

  function populateCourseDropdowns() {
    const filterSel = $('leadCourseFilter');
    const manSel = $('manLeadCourse');
    filterSel.innerHTML = '<option value="all">All Interested Courses</option>' +
      DEFAULT_COURSES.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('');
    manSel.innerHTML = DEFAULT_COURSES
      .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)} (${escapeHtml(c.duration)})</option>`)
      .join('');
  }

  function formatTime(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return escapeHtml(iso);
    return d.toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  }

  function getFilteredLeads() {
    const q = $('leadSearchInput').value.trim().toLowerCase();
    const courseFilter = $('leadCourseFilter').value;
    const statusFilter = $('leadStatusFilter').value;

    return state.leads.filter((l) => {
      if (courseFilter !== 'all' && l.courseId !== courseFilter) return false;
      if (statusFilter !== 'all' && (l.status || 'New') !== statusFilter) return false;
      if (q) {
        const hay = `${l.name || ''} ${l.phone || ''} ${l.address || ''} ${l.courseName || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderDashboard() {
    $('kpiTotalLeads').textContent = String(state.leads.length);
    $('kpiNewLeads').textContent = String(state.leads.filter((l) => (l.status || 'New') === 'New').length);
    $('kpiContactedLeads').textContent = String(
      state.leads.filter((l) => l.status === 'Contacted' || l.status === 'Interested').length
    );
    $('kpiEnrolledLeads').textContent = String(state.leads.filter((l) => l.status === 'Enrolled').length);

    const rows = getFilteredLeads();
    const tbody = $('leadsTableBody');

    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#64748b;padding:26px;">No visitor inquiries match yet.</td></tr>';
      return;
    }

    tbody.innerHTML = rows
      .map((l) => {
        const cleanPhone = normalizePhone(l.phone) || l.phone;
        const waMsg = encodeURIComponent(`Hi ${l.name || 'Student'}, I am Krishna Paul from ProSkill Computer & AI Academy regarding your inquiry for ${l.courseName || 'our course'}.`);
        const curStatus = l.status || 'New';
        return `
          <tr>
            <td>${escapeHtml(formatTime(l.visitedAt))}</td>
            <td><strong>${escapeHtml(l.name || '—')}</strong></td>
            <td>
              <div class="phone-actions">
                <strong>${escapeHtml(cleanPhone)}</strong>
                <a href="tel:+91${escapeHtml(cleanPhone)}" class="mini-link mini-call">📞 Call</a>
                <a href="https://wa.me/91${escapeHtml(cleanPhone)}?text=${waMsg}" target="_blank" rel="noopener noreferrer" class="mini-link mini-wa">💬 WA</a>
              </div>
            </td>
            <td>${escapeHtml(l.address || '—')}</td>
            <td><span class="course-chip">${escapeHtml(l.courseName || l.courseId || '—')}</span></td>
            <td><span class="source-chip">${escapeHtml(l.source || 'Website')}</span></td>
            <td>
              <select data-lead-status="${escapeHtml(l.id)}" aria-label="Lead Status">
                <option value="New" ${curStatus === 'New' ? 'selected' : ''}>New</option>
                <option value="Contacted" ${curStatus === 'Contacted' ? 'selected' : ''}>Contacted</option>
                <option value="Interested" ${curStatus === 'Interested' ? 'selected' : ''}>Interested</option>
                <option value="Enrolled" ${curStatus === 'Enrolled' ? 'selected' : ''}>Enrolled</option>
                <option value="Closed" ${curStatus === 'Closed' ? 'selected' : ''}>Closed</option>
              </select>
            </td>
            <td>
              <button type="button" class="mini-del" data-lead-delete="${escapeHtml(l.id)}">🗑️ Delete</button>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  async function callSpaceAction(actionName, payload = {}, method = 'POST') {
    try {
      const res = await fetch(`/wp-json/spacepress/v1/actions/${encodeURIComponent(actionName)}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: method === 'GET' ? undefined : JSON.stringify(payload || {})
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        return { ok: false, status: res.status, error: (json && (json.message || json.detail)) || 'Server error' };
      }
      return { ok: true, data: json && json.data !== undefined ? json.data : json };
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : 'Network error' };
    }
  }

  async function saveLeadRecord(record) {
    const idx = state.leads.findIndex((l) => l.id === record.id);
    if (idx >= 0) state.leads[idx] = record;
    else state.leads.unshift(record);
    saveLeadsLocal();

    callSpaceAction('submitLead', {
      phone: record.phone,
      name: record.name,
      address: record.address || 'Not provided',
      courseId: record.courseId || 'excel',
      courseName: record.courseName || 'MS Excel Mastery',
      source: record.source || 'Leads Admin'
    }).catch(() => {});

    if (state.db) {
      try {
        await state.db.collection('leads').doc(record.id).set(record, { merge: true });
      } catch (err) {
        console.warn('Firestore lead save error:', err);
      }
    }
  }

  async function deleteLeadById(id) {
    const target = state.leads.find((l) => l.id === id);
    state.leads = state.leads.filter((l) => l.id !== id);
    saveLeadsLocal();
    const phone = normalizePhone((target && target.phone) || id);
    if (phone.length === 10) {
      await callSpaceAction('adminDeleteLead', { adminPin: state.verifiedPin || state.adminPin, phone });
    }
    if (state.db) {
      try {
        await state.db.collection('leads').doc(id).delete();
      } catch (err) {
        console.warn('Firestore lead delete error:', err);
      }
    }
  }

  function updateCloudLinkPreview() {
    if (state.firebaseConfig && state.firebaseConfig.apiKey) {
      $('leadsFirebaseJson').value = JSON.stringify(state.firebaseConfig, null, 2);
      $('promoSyncLinkWrap').classList.remove('hidden');
      $('promoCloudLinkOutput').value = `${PROMO_BASE_URL}#fb=${encodeBase64Json(state.firebaseConfig)}`;
    }
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function initFirebaseIfConfigured() {
    updateCloudLinkPreview();
    if (!state.firebaseConfig || !state.firebaseConfig.apiKey || !state.firebaseConfig.projectId) return;
    try {
      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js');
      if (!window.firebase.apps.length) window.firebase.initializeApp(state.firebaseConfig);
      state.db = window.firebase.firestore();
      $('leadsCloudStatus').textContent = '✅ Cloud Sync Connected';
      $('leadsCloudStatus').classList.add('connected');

      state.db.collection('leads').onSnapshot((snap) => {
        const list = [];
        snap.forEach((doc) => list.push(doc.data()));
        list.sort((a, b) => String(b.visitedAt || '').localeCompare(String(a.visitedAt || '')));
        state.leads = list;
        saveLeadsLocal();
        if (state.unlocked) renderDashboard();
      });
    } catch (_err) {
      $('leadsCloudStatus').textContent = '⚠️ Firebase Error';
    }
  }

  function exportCsv() {
    const rows = getFilteredLeads();
    if (!rows.length) {
      showToast('No leads to export.');
      return;
    }
    const headers = ['Date', 'Name', 'Phone', 'Address', 'Interested Course', 'Source', 'Status'];
    const escapeCsv = (val) => `"${String(val || '').replace(/"/g, '""')}"`;
    const lines = [headers.join(',')].concat(
      rows.map((r) =>
        [
          formatTime(r.visitedAt),
          r.name,
          r.phone,
          r.address,
          r.courseName,
          r.source,
          r.status || 'New'
        ]
          .map(escapeCsv)
          .join(',')
      )
    );
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `proskill-visitor-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Visitor leads exported as CSV!');
  }

  async function unlockPanel() {
    const pin = $('leadsPinInput').value.trim();
    const cloudRes = await callSpaceAction('adminVerifyAndLoad', { adminPin: pin });

    if (cloudRes.ok && cloudRes.data) {
      state.verifiedPin = pin;
      $('leadsPinError').classList.add('hidden');
      state.unlocked = true;
      loadLocalData();
      const cloudLeads = Array.isArray(cloudRes.data.leads) ? cloudRes.data.leads : [];
      const merged = [...cloudLeads];
      state.leads.forEach((ll) => {
        if (!merged.some((cl) => cl.phone === ll.phone)) merged.push(ll);
      });
      state.leads = merged;
      saveLeadsLocal();
      $('leadsCloudStatus').textContent = '✅ Spacefast Cloud DB Synced';
      $('leadsCloudStatus').classList.add('connected');
      $('leadsLoginView').classList.add('hidden');
      $('leadsDashView').classList.remove('hidden');
      $('lockAdminBtn').classList.remove('hidden');
      renderDashboard();
      return;
    }

    if (!cloudRes.status && pin === state.adminPin) {
      state.verifiedPin = pin;
      $('leadsPinError').classList.add('hidden');
      state.unlocked = true;
      loadLocalData();
      $('leadsLoginView').classList.add('hidden');
      $('leadsDashView').classList.remove('hidden');
      $('lockAdminBtn').classList.remove('hidden');
      renderDashboard();
      return;
    }

    $('leadsPinError').classList.remove('hidden');
  }

  function bindEvents() {
    $('leadsUnlockBtn').addEventListener('click', unlockPanel);
    $('leadsPinInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        unlockPanel();
      }
    });

    $('lockAdminBtn').addEventListener('click', () => {
      state.unlocked = false;
      $('leadsPinInput').value = '';
      $('leadsDashView').classList.add('hidden');
      $('lockAdminBtn').classList.add('hidden');
      $('leadsLoginView').classList.remove('hidden');
    });

    $('leadSearchInput').addEventListener('input', renderDashboard);
    $('leadCourseFilter').addEventListener('change', renderDashboard);
    $('leadStatusFilter').addEventListener('change', renderDashboard);

    $('toggleCloudBoxBtn').addEventListener('click', () => {
      $('cloudSettingsBox').classList.toggle('hidden');
    });

    $('saveLeadsFirebaseBtn').addEventListener('click', () => {
      try {
        const parsed = JSON.parse($('leadsFirebaseJson').value.trim());
        if (!parsed.apiKey || !parsed.projectId) {
          showToast('Invalid Firebase JSON: apiKey and projectId required.');
          return;
        }
        state.firebaseConfig = parsed;
        localStorage.setItem(KEYS.FIREBASE, JSON.stringify(parsed));
        initFirebaseIfConfigured();
        showToast('Firebase Cloud Sync connected!');
      } catch (_err) {
        showToast('Invalid JSON format.');
      }
    });

    $('copyPromoCloudBtn').addEventListener('click', () => {
      navigator.clipboard?.writeText($('promoCloudLinkOutput').value).then(() => {
        showToast('Cloud-linked Promo URL copied!');
      });
    });

    $('exportCsvBtn').addEventListener('click', exportCsv);

    $('manAddLeadBtn').addEventListener('click', async () => {
      const name = $('manLeadName').value.trim();
      const phone = normalizePhone($('manLeadPhone').value);
      const address = $('manLeadAddress').value.trim();
      const courseId = $('manLeadCourse').value;
      const course = DEFAULT_COURSES.find((c) => c.id === courseId) || DEFAULT_COURSES[0];

      if (name.length < 2 || phone.length !== 10 || address.length < 2) {
        showToast('Enter Name, 10-digit Phone & Address.');
        return;
      }

      const record = {
        id: `LD-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
        name,
        phone,
        address,
        courseId: course.id,
        courseName: course.name,
        courseDuration: course.duration,
        source: 'Manual Entry',
        status: 'New',
        visitedAt: new Date().toISOString()
      };
      await saveLeadRecord(record);
      $('manLeadName').value = '';
      $('manLeadPhone').value = '';
      $('manLeadAddress').value = '';
      renderDashboard();
      showToast(`${name} added to Visitor Leads!`);
    });

    $('leadsTableBody').addEventListener('change', async (e) => {
      const sel = e.target.closest('[data-lead-status]');
      if (!sel) return;
      const id = sel.getAttribute('data-lead-status');
      const lead = state.leads.find((l) => l.id === id);
      if (!lead) return;
      lead.status = sel.value;
      await saveLeadRecord(lead);
      renderDashboard();
      showToast(`${lead.name} marked as ${sel.value}.`);
    });

    $('leadsTableBody').addEventListener('click', async (e) => {
      const del = e.target.closest('[data-lead-delete]');
      if (!del) return;
      const id = del.getAttribute('data-lead-delete');
      await deleteLeadById(id);
      renderDashboard();
      showToast('Lead deleted.');
    });

    let deleteAllArmed = false;
    let deleteAllTimer = null;
    $('deleteAllLeadsBtn').addEventListener('click', async () => {
      const btn = $('deleteAllLeadsBtn');
      if (!state.leads.length) {
        showToast('No leads to delete.');
        return;
      }
      if (!deleteAllArmed) {
        deleteAllArmed = true;
        btn.textContent = '⚠️ Click Again to Confirm Delete All';
        clearTimeout(deleteAllTimer);
        deleteAllTimer = setTimeout(() => {
          deleteAllArmed = false;
          btn.textContent = '🗑️ Delete All Leads';
        }, 3500);
        return;
      }
      deleteAllArmed = false;
      clearTimeout(deleteAllTimer);
      btn.textContent = '🗑️ Delete All Leads';
      const ids = state.leads.map((l) => l.id);
      await callSpaceAction('adminDeleteLead', { adminPin: state.verifiedPin || state.adminPin, phone: '__ALL__' });
      for (const id of ids) {
        if (state.db) await state.db.collection('leads').doc(id).delete().catch(() => {});
      }
      state.leads = [];
      saveLeadsLocal();
      renderDashboard();
      showToast('All visitor leads deleted!');
    });

    window.addEventListener('storage', (e) => {
      if (e.key === KEYS.LEADS || e.key === KEYS.CONFIG) {
        loadLocalData();
        if (state.unlocked) renderDashboard();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    loadLocalData();
    populateCourseDropdowns();
    bindEvents();
    initFirebaseIfConfigured();
  });
})();