(async function loadDynamicSettings() {
  const API_BASE = window.APP_CONFIG?.API_BASE || "";
  if (!API_BASE || API_BASE.includes("YOUR-SUBDOMAIN")) return;
  try {
    const res = await fetch(`${API_BASE}/api/settings`);
    if (!res.ok) return;
    const s = await res.json();

    // Footer contact & map
    const addrEl = document.getElementById("footer-address");
    const phoneEl = document.getElementById("footer-phone");
    const emailEl = document.getElementById("footer-email");
    const mapEl = document.getElementById("footer-map");
    if (addrEl && s.address) addrEl.textContent = s.address;
    if (phoneEl && s.phone) phoneEl.textContent = s.phone;
    if (emailEl && s.email) emailEl.textContent = s.email;
    if (mapEl && s.map_lat && s.map_lng) {
      mapEl.src = `https://maps.google.com/maps?q=${s.map_lat},${s.map_lng}&z=15&output=embed`;
    }

    // Dynamic Logo & Hero Cover Image
    const logoWrap = document.getElementById("site-logo-wrap");
    if (logoWrap && s.logo_gdrive_id) {
      logoWrap.innerHTML = `<img src="${API_BASE}/api/image/${encodeURIComponent(s.logo_gdrive_id)}" alt="Site Logo" />`;
    }
    const heroEl = document.getElementById("hero");
    if (heroEl && s.cover_gdrive_id) {
      const coverUrl = `${API_BASE}/api/image/${encodeURIComponent(s.cover_gdrive_id)}`;
      heroEl.style.backgroundImage = `linear-gradient(rgba(6, 33, 64, 0.72), rgba(11, 60, 115, 0.78)), url('${coverUrl}')`;
    }

    // Dynamic 4 KPI Stats
    if (s.stat_faculty) { const el = document.getElementById("stat-faculty"); if (el) el.textContent = s.stat_faculty; }
    if (s.stat_courses) { const el = document.getElementById("stat-courses"); if (el) el.textContent = s.stat_courses; }
    if (s.stat_pubs) { const el = document.getElementById("stat-pubs"); if (el) el.textContent = s.stat_pubs; }
    if (s.stat_innovations) { const el = document.getElementById("stat-innovations"); if (el) el.textContent = s.stat_innovations; }
  } catch (err) {
    console.warn("Using default site settings:", err);
  }
})();
