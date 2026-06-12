/* ============================================
   CEFA FINANCE — JavaScript Principal
   ============================================ */

/* ── Toast ── */
function toast(msg, icon = '✅') {
  const tc = document.getElementById('toast-container');
  if (!tc) return;
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  tc.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 350); }, 3800);
}

/* ── Back to top ── */
window.addEventListener('scroll', () => {
  const btn = document.getElementById('back-top');
  if (btn) btn.classList.toggle('show', scrollY > 400);
});

/* ── Mobile nav ── */
function openMobileNav() {
  const nav = document.getElementById('mobile-nav');
  if (nav) { nav.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeMobileNav() {
  const nav = document.getElementById('mobile-nav');
  if (nav) { nav.classList.remove('open'); document.body.style.overflow = ''; }
}

/* ── Compteurs animés ── */
function animateCounter(el, target, suffix = '', duration = 1800) {
  let start = null;
  const startVal = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = Math.round(startVal + (target - startVal) * eased);
    el.textContent = val.toLocaleString('fr-FR') + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !e.target.dataset.counted) {
        e.target.dataset.counted = '1';
        const target = parseInt(e.target.dataset.count);
        const suffix = e.target.dataset.suffix || '';
        animateCounter(e.target, target, suffix);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(c => observer.observe(c));
}

/* ── FAQ Accordion ── */
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Ferme tous
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      // Ouvre celui cliqué si pas déjà ouvert
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ── Simulateur de financement ── */
function runSimulator() {
  const montant = parseFloat(document.getElementById('sim-montant')?.value || 0);
  const duree   = parseInt(document.getElementById('sim-duree')?.value || 12);
  const type    = document.getElementById('sim-type')?.value || 'credit';

  if (!montant || montant <= 0) {
    toast('Veuillez entrer un montant valide', '⚠️');
    return;
  }

  let resultLabel = '';
  let resultVal = '';
  let note = '';

  if (type === 'credit') {
    // Mensualité approx taux 9%/an
    const tauxMensuel = 0.09 / 12;
    const mensualite = montant * tauxMensuel / (1 - Math.pow(1 + tauxMensuel, -duree));
    resultLabel = 'Mensualité estimée';
    resultVal = Math.round(mensualite).toLocaleString('fr-FR') + ' FCFA';
    note = `Sur ${duree} mois • Taux indicatif 9% / an`;
  } else if (type === 'subvention') {
    const taux = 0.25;
    const subvention = montant * taux;
    resultLabel = 'Subvention potentielle';
    resultVal = Math.round(subvention).toLocaleString('fr-FR') + ' FCFA';
    note = `Estimation basée sur 25% du projet • Variable selon dispositif`;
  } else if (type === 'garantie') {
    const garantie = montant * 0.70;
    resultLabel = 'Garantie mobilisable';
    resultVal = Math.round(garantie).toLocaleString('fr-FR') + ' FCFA';
    note = `Jusqu'à 70% du financement via fonds de garantie`;
  }

  const display = document.getElementById('sim-result-amount');
  const labelEl = document.getElementById('sim-result-label');
  const noteEl  = document.getElementById('sim-result-note');
  if (display) display.textContent = resultVal;
  if (labelEl) labelEl.textContent = resultLabel;
  if (noteEl)  noteEl.textContent  = note;
  toast('Simulation calculée ! Contactez-nous pour une analyse précise.');
}

/* ── Formulaire contact ── */
function sendContact() {
  const name    = document.getElementById('c-name')?.value.trim();
  const phone   = document.getElementById('c-phone')?.value.trim();
  const email   = document.getElementById('c-email')?.value.trim();
  const company = document.getElementById('c-company')?.value.trim();
  const type    = document.getElementById('c-type')?.value;
  const montant = document.getElementById('c-montant')?.value.trim();
  const msg     = document.getElementById('c-msg')?.value.trim();

  if (!name || !phone || !msg) {
    toast('Veuillez remplir tous les champs obligatoires', '⚠️');
    return;
  }

  const text = encodeURIComponent(
    `Bonjour CEFA Finance 👋\n\n*Nouvelle demande depuis le site*\n\n` +
    `👤 Nom : ${name}\n` +
    `🏢 Entreprise : ${company || 'Non précisé'}\n` +
    `📞 Téléphone : ${phone}\n` +
    `📧 Email : ${email || 'Non précisé'}\n` +
    `📋 Type de financement : ${type}\n` +
    (montant ? `💰 Montant recherché : ${montant} FCFA\n` : '') +
    `\n💬 Message :\n${msg}`
  );
  window.open(`https://wa.me/2250022490118?text=${text}`, '_blank');
  toast('Message envoyé ! Nous vous répondons dans les plus brefs délais. ✅');
}

/* ── Formulaire demande de dossier (hero) ── */
function sendQuickRequest() {
  const name    = document.getElementById('hcc-name')?.value.trim();
  const phone   = document.getElementById('hcc-phone')?.value.trim();
  const type    = document.getElementById('hcc-type')?.value;
  const montant = document.getElementById('hcc-montant')?.value.trim();

  if (!name || !phone) {
    toast('Veuillez entrer votre nom et téléphone', '⚠️');
    return;
  }

  const text = encodeURIComponent(
    `Bonjour CEFA Finance 👋\n\n*Demande rapide depuis le site*\n\n` +
    `👤 Nom : ${name}\n📞 Téléphone : ${phone}\n` +
    `📋 Type de financement : ${type}\n` +
    (montant ? `💰 Montant : ${montant} FCFA\n` : '') +
    `\nJe souhaite être contacté(e) pour une étude de mon dossier.`
  );
  window.open(`https://wa.me/2250022490118?text=${text}`, '_blank');
  toast('Demande envoyée ! Un conseiller vous rappelle sous 24h. ✅');
}

/* ── Scroll animations ── */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.animationPlayState = 'running';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.service-card, .sector-card, .testi-card, .value-card').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  initCounters();
  initFAQ();
  initScrollAnimations();

  // Simulateur défaut
  const simResult = document.getElementById('sim-result-amount');
  if (simResult) simResult.textContent = '— FCFA';
});