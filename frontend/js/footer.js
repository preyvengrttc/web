(async function loadDynamicFooter() {
  const API_BASE = window.APP_CONFIG?.API_BASE || "";
  if (!API_BASE || API_BASE.includes("YOUR-SUBDOMAIN")) return;
  try {
    const res = await fetch(`${API_BASE}/api/settings`);
    if (!res.ok) return;
    const s = await res.json();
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
  } catch (err) {
    console.warn("Using default footer settings:", err);
  }
})();
