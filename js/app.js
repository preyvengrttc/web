// const API_BASE = window.APP_CONFIG?.API_BASE || "";
// let currentLang = localStorage.getItem("lang") || "en";
// let allCategories = [];
// let allPosts = [];
// let allMenus = [];
// let cachedStaffGroups = [];
// let activeStaffLevel = "management";

// const ICON_MAP = {
//   cap: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
//   user: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>`,
//   users: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
//   book: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
//   news: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="12" x2="13" y2="12"/></svg>`,
//   building: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/></svg>`,
//   faculty: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h20"/><path d="M4 20V10l8-6 8 6v10"/></svg>`,
//   code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><polyline points="9 9 7 11 9 13"/><polyline points="15 9 17 11 15 13"/></svg>`,
//   file: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
// };

// const quickItems = [
//   { label: "CURRICULUM", km: "កម្មវិធីសិក្សា", href: "#cat-program", icon: ICON_MAP.cap },
//   { label: "LECTURERS", km: "សាស្ត្រាចារ្យ", href: "#staff", icon: ICON_MAP.user },
//   { label: "PUBLICATIONS", km: "ការបោះពុម្ពផ្សាយ", href: "#dynamic-categories", icon: ICON_MAP.book },
//   { label: "NEWS & EVENTS", km: "ព័ត៌មាន & ព្រឹត្តិការណ៍", href: "#cat-news", icon: ICON_MAP.news },
//   { label: "ABOUT RTTC", km: "អំពីវិទ្យាស្ថាន", href: "about.html", icon: ICON_MAP.building },
//   { label: "FACULTIES", km: "មហាវិទ្យាល័យ", href: "#staff", icon: ICON_MAP.faculty },
//   { label: "ACCESS LMS", km: "ប្រព័ន្ធ LMS", href: "#cat-program", icon: ICON_MAP.code },
//   { label: "ACCESS E-LIBRARY", km: "បណ្ណាល័យអេឡិចត្រូនិក", href: "#dynamic-categories", icon: ICON_MAP.file },
// ];

// const defaultCategories = [
//   { slug: "program", name_km: "កម្មវិធីសិក្សា និងធនធាន", name_en: "Curriculum & Resources", display_mode: "carousel" },
//   { slug: "news", name_km: "ព័ត៌មានថ្មីៗ", name_en: "Latest News", display_mode: "grid" },
//   { slug: "event", name_km: "ព្រឹត្តិការណ៍ខាងមុខ", name_en: "Upcoming Events", display_mode: "list" },
// ];

// const translations = {
//   en: {
//     brand: "RTTC Prey Veng",
//     nav_about: "About",
//     nav_staff: "Lecturers",
//     nav_programs: "Sections",
//     hero_title: "Developing Quality Educators for the Future",
//     hero_desc: "A center of excellence for teacher training, educational research, and lifelong professional development.",
//     hero_cta: "Explore Programs",
//     stat_faculty: "Faculty Members",
//     stat_courses: "Academic Courses",
//     stat_pubs: "Publications & Research",
//     stat_innovations: "Student Innovations",
//     welcome_title: "WELCOME TO REGIONAL TEACHER TRAINING CENTER (RTTC Prey Veng)",
//     welcome_desc: "We offer bachelor-level education programs for Primary and Lower Secondary Teacher Education (12+4) and (BA+1). We conduct educational research and develop innovative digital learning systems.",
//     welcome_cta: "Read Full History & Mission →",
//     staff_eyebrow: "OUR ACADEMIC STAFF",
//     staff_title: "FEATURED LECTURERS & MANAGEMENT",
//     toggle: "ខ្មែរ",
//   },
//   km: {
//     brand: "មជ្ឈមណ្ឌលគរុកោសល្យភូមិភាគ ព្រៃវែង",
//     nav_about: "អំពីយើង",
//     nav_staff: "សាស្ត្រាចារ្យ",
//     nav_programs: "ផ្នែកនានា",
//     hero_title: "បណ្តុះបណ្តាលគ្រូបង្រៀនប្រកបដោយគុណភាព",
//     hero_desc: "មជ្ឈមណ្ឌលឧត្តមភាពក្នុងការអប់រំ ការស្រាវជ្រាវ និងការអភិវឌ្ឍវិជ្ជាជីវៈគ្រូបង្រៀន។",
//     hero_cta: "ស្វែងយល់ពីកម្មវិធីសិក្សា",
//     stat_faculty: "សាស្ត្រាចារ្យ & បុគ្គលិក",
//     stat_courses: "មុខវិជ្ជាសិក្សា",
//     stat_pubs: "ការបោះពុម្ពផ្សាយ",
//     stat_innovations: "នវានុវត្តន៍និស្សិត",
//     welcome_title: "សូមស្វាគមន៍មកកាន់មជ្ឈមណ្ឌលគរុកោសល្យភូមិភាគ ព្រៃវែង",
//     welcome_desc: "យើងខ្ញុំផ្តល់ជូនកម្មវិធីបណ្តុះបណ្តាលបរិញ្ញាបត្រអប់រំ (១២+៤) និង (បរិញ្ញាបត្រ+១)។",
//     welcome_cta: "អានប្រវត្តិ និងបេសកកម្ម →",
//     staff_eyebrow: "បុគ្គលិកសិក្សា",
//     staff_title: "គណៈគ្រប់គ្រង និងសាស្ត្រាចារ្យ",
//     toggle: "EN",
//   },
// };

// function applyTranslations() {
//   const dict = translations[currentLang] || translations.en;
//   document.documentElement.lang = currentLang;
//   document.querySelectorAll("[data-i18n]").forEach((el) => {
//     const key = el.getAttribute("data-i18n");
//     if (dict[key]) el.textContent = dict[key];
//   });
//   const toggleBtn = document.getElementById("lang-toggle");
//   if (toggleBtn) toggleBtn.textContent = dict.toggle;
//   renderQuickMenus();
// }

// function renderQuickMenus() {
//   const menuEl = document.getElementById("quick-menu");
//   const dockEl = document.getElementById("osx-dock");
//   if (!menuEl || !dockEl) return;

//   const navEl = document.getElementById("nav-links");
//   const dynamicNav = allMenus.filter((m) => m.menu_type === "nav");
//   if (navEl && dynamicNav.length) {
//     const langBtn = document.getElementById("lang-toggle");
//     navEl.innerHTML =
//       dynamicNav
//         .map((m) => `<li><a href="${m.href}">${currentLang === "km" ? m.label_km || m.label_en : m.label_en}</a></li>`)
//         .join("") + `<li></li>`;
//     if (langBtn) navEl.lastElementChild.appendChild(langBtn);
//   }

//   const dynamicFloat = allMenus
//     .filter((m) => m.menu_type === "floating")
//     .map((m) => ({
//       label: m.label_en,
//       km: m.label_km || m.label_en,
//       href: m.href,
//       icon: ICON_MAP[m.icon_key] || ICON_MAP.book,
//     }));
//   const activeQuick = dynamicFloat.length ? dynamicFloat : quickItems;

//   menuEl.innerHTML = activeQuick
//     .map(
//       (item) => `
//     <a href="${item.href}" class="quick-item">
//       <div class="quick-icon">${item.icon}</div>
//       <span class="quick-label">${currentLang === "km" ? item.km : item.label}</span>
//     </a>
//   `
//     )
//     .join("");

//   dockEl.innerHTML = activeQuick
//     .map(
//       (item) => `
//     <a href="${item.href}" class="dock-item" data-tooltip="${currentLang === "km" ? item.km : item.label}">
//       ${item.icon}
//       <span class="dock-dot"></span>
//     </a>
//   `
//     )
//     .join("");

//   const dockItems = Array.from(dockEl.querySelectorAll(".dock-item"));
//   let rafId = null;

//   dockEl.onmousemove = (e) => {
//     if (rafId) cancelAnimationFrame(rafId);
//     rafId = requestAnimationFrame(() => {
//       const mouseX = e.clientX;
//       dockItems.forEach((el) => {
//         const rect = el.getBoundingClientRect();
//         const centerX = rect.left + rect.width / 2;
//         const distance = Math.abs(mouseX - centerX);
//         const radius = 140;
//         const influence = distance < radius ? Math.cos((distance / radius) * (Math.PI / 2)) : 0;
//         const scale = 1 + influence * 0.48;
//         const lift = influence * 16;
//         const spread = influence * 6;
//         el.style.transform = `translateY(${-lift}px) scale(${scale})`;
//         el.style.margin = `0 ${spread}px`;
//       });
//     });
//   };

//   dockEl.onmouseleave = () => {
//     if (rafId) cancelAnimationFrame(rafId);
//     dockItems.forEach((el) => {
//       el.style.transform = "translateY(0) scale(1)";
//       el.style.margin = "0px";
//     });
//   };
// }

// function setupFloatingDockScroll() {
//   const anchor = document.getElementById("quick-menu-anchor");
//   const footer = document.getElementById("footer");
//   const dock = document.getElementById("osx-dock");
//   if (!anchor || !footer || !dock) return;

//   function update() {
//     const pastMenu = anchor.getBoundingClientRect().bottom < 40;
//     const atFooter = footer.getBoundingClientRect().top <= window.innerHeight - 20;
//     dock.classList.toggle("visible", pastMenu && !atFooter);
//   }
//   window.addEventListener("scroll", update, { passive: true });
//   window.addEventListener("resize", update);
//   update();
// }

// function renderStaff(level = "management") {
//   const grid = document.getElementById("staff-grid");
//   if (!grid) return;

//   const dbStaff = allPosts
//     .filter((p) => p.category === "faculty" && (p.sub_category || "management") === level)
//     .map((p) => ({
//       id: p.id,
//       name: currentLang === "km" ? p.title_km || p.title_en : p.title_en,
//       title: "",
//       role: p.badge_text || (currentLang === "km" ? "សាស្ត្រាចារ្យ" : "Lecturer"),
//       degree: currentLang === "km" ? p.content_km || p.content_en : p.content_en,
//       img: p.gdrive_image_id
//         ? `${API_BASE}/api/image/${encodeURIComponent(p.gdrive_image_id)}`
//         : "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
//       email: p.email || "prey.veng.rttc@moeys.gov.kh",
//     }));

//   if (!dbStaff.length) {
//     grid.innerHTML = `<p style="grid-column:1/-1; color:var(--muted); text-align:center; padding:1.5rem 0;">${
//       currentLang === "km" ? "មិនទាន់មានទិន្នន័យសាស្ត្រាចារ្យនៅឡើយទេ។" : "No faculty profiles published yet."
//     }</p>`;
//     return;
//   }

//   grid.innerHTML = dbStaff
//     .map((person) => {
//       const url = `profile.html?id=${encodeURIComponent(person.id)}`;
//       return `
//       <article class="staff-card">
//         <img class="staff-avatar" src="${person.img}" alt="${person.name}" loading="lazy" />
//         <div class="staff-name">${person.name}</div>
//         <div class="staff-title">${person.title || ""}</div>
//         <div class="staff-role">${person.role || ""}</div>
//         <div class="staff-degree">${person.degree || ""}</div>
//         <div class="staff-footer">
//           <a href="mailto:${person.email}">✉</a>
//           <a href="${url}">${currentLang === "km" ? "ប្រវត្តិរូប ›" : "Profile ›"}</a>
//         </div>
//       </article>
//     `;
//     })
//     .join("");
// }

// function renderStaffGroups() {
//   const tabsWrap = document.querySelector(".staff-tabs, .level-tabs");
//   if (!tabsWrap || !cachedStaffGroups.length) return;

//   const isKm = currentLang === "km";
//   const activeLabel = isKm ? "សកម្ម" : "ACTIVE";
//   const selectLabel = isKm ? "ជ្រើសរើស" : "SELECT";

//   if (!activeStaffLevel && cachedStaffGroups[0]) {
//     activeStaffLevel = cachedStaffGroups[0].slug;
//   }

//   tabsWrap.innerHTML = cachedStaffGroups
//     .map((g) => {
//       const isActive = g.slug === activeStaffLevel;
//       const title = isKm ? g.name_km || g.name_en : g.name_en;
//       const subtitle = isKm ? g.subtitle_km || g.subtitle_en : g.subtitle_en;
//       const icon = ICON_MAP[g.icon_key] || ICON_MAP.user;
//       return `
//         <button class="staff-tab level-tab ${isActive ? "active" : ""}" data-level="${g.slug}">
//           <div class="tab-icon">${icon}</div>
//           <div>
//             <strong>${title}</strong>
//             <span>${subtitle}</span>
//           </div>
//           <span class="tab-badge tab-pill">${isActive ? activeLabel : selectLabel}</span>
//         </button>
//       `;
//     })
//     .join("");

//   tabsWrap.querySelectorAll("[data-level]").forEach((btn) => {
//     btn.addEventListener("click", () => {
//       activeStaffLevel = btn.dataset.level;
//       renderStaffGroups();
//       renderStaff(activeStaffLevel);
//     });
//   });
// }

// async function loadDynamicStaffGroups() {
//   try {
//     const res = await fetch(`${API_BASE}/api/staff-groups`);
//     if (!res.ok) return;
//     const groups = await res.json();
//     if (!Array.isArray(groups) || !groups.length) return;
//     cachedStaffGroups = groups;
//     activeStaffLevel = groups[0].slug;
//     renderStaffGroups();
//     renderStaff(activeStaffLevel);
//   } catch (e) {
//     console.warn("Could not load staff groups:", e);
//   }
// }

// // Read-Only PDF Modal
// window.openPdfModal = function (title, pdfId) {
//   const modal = document.getElementById("pdf-modal");
//   const frame = document.getElementById("pdf-frame");
//   if (!modal || !frame) return;
//   document.getElementById("pdf-modal-title").textContent = `${title} (Read-Only)`;
//   if (pdfId && API_BASE && !API_BASE.includes("YOUR-SUBDOMAIN")) {
//     frame.src = `${API_BASE}/api/pdf/${encodeURIComponent(pdfId)}#toolbar=0&navpanes=0&scrollbar=0`;
//   } else {
//     frame.src = "about:blank";
//   }
//   modal.classList.add("open");
// };

// document.getElementById("pdf-modal-close")?.addEventListener("click", () => {
//   document.getElementById("pdf-modal")?.classList.remove("open");
//   const frame = document.getElementById("pdf-frame");
//   if (frame) frame.src = "about:blank";
// });

// function renderDynamicCategories() {
//   const container = document.getElementById("dynamic-categories");
//   if (!container) return;

//   const cats = (allCategories.length ? allCategories : defaultCategories).filter((c) => c.slug !== "faculty");
//   const emptyText = currentLang === "km" ? "មិនទាន់មានអត្ថបទនៅឡើយទេ។" : "No posts published yet.";

//   container.innerHTML = cats
//     .map((cat) => {
//       const title = currentLang === "km" ? cat.name_km || cat.name_en : cat.name_en;
//       const mode = cat.display_mode || "grid";
//       const posts = allPosts.filter((p) => p.category === cat.slug);

//       if (mode === "carousel") {
//         return `
//         <section id="cat-${cat.slug}" class="surface-box">
//           <div class="section-header-row">
//             <div><div class="eyebrow">RESOURCES</div><h2 class="gradient-heading" style="margin-bottom:0;">${title}</h2></div>
//             <div class="carousel-controls">
//               <button class="carousel-btn" data-prev="${cat.slug}">‹</button>
//               <button class="carousel-btn" data-next="${cat.slug}">›</button>
//             </div>
//           </div>
//           <div class="carousel-viewport" id="vp-${cat.slug}"><div class="carousel-track" id="track-${cat.slug}"></div></div>
//           <div class="carousel-dots" id="dots-${cat.slug}"></div>
//         </section>
//       `;
//       }

//       if (mode === "list") {
//         return `
//         <section id="cat-${cat.slug}" class="surface-box">
//           <div class="section-header-row"><div><div class="eyebrow">${cat.slug.toUpperCase()}</div><h2 class="gradient-heading" style="margin-bottom:0;">${title}</h2></div></div>
//           <div class="list-view">
//             ${
//               posts.length
//                 ? posts
//                     .map(
//                       (p) => `
//               <a href="post.html?id=${encodeURIComponent(p.id)}" class="list-card ${p.gdrive_image_id ? "" : "no-img"}">
//                 ${p.gdrive_image_id ? `<img src="${API_BASE}/api/image/${encodeURIComponent(p.gdrive_image_id)}" alt="" loading="lazy" />` : ""}
//                 <div class="card-body">
//                   ${p.badge_text ? `<span class="badge-pill">${p.badge_text}</span>` : ""}
//                   <div class="card-meta">${p.event_date || (p.created_at || "").slice(0, 10)}</div>
//                   <h3>${currentLang === "km" ? p.title_km || p.title_en : p.title_en}</h3>
//                   <p>${currentLang === "km" ? p.content_km || "" : p.content_en || ""}</p>
//                 </div>
//               </a>
//             `
//                     )
//                     .join("")
//                 : `<p style="color:var(--muted);">${emptyText}</p>`
//             }
//           </div>
//         </section>
//       `;
//       }

//       return `
//       <section id="cat-${cat.slug}" class="surface-box">
//         <div class="section-header-row"><div><div class="eyebrow">${cat.slug.toUpperCase()}</div><h2 class="gradient-heading" style="margin-bottom:0;">${title}</h2></div></div>
//         <div class="grid">
//           ${
//             posts.length
//               ? posts
//                   .map(
//                     (p) => `
//             <a href="post.html?id=${encodeURIComponent(p.id)}" class="card">
//               ${p.gdrive_image_id ? `<img src="${API_BASE}/api/image/${encodeURIComponent(p.gdrive_image_id)}" alt="" loading="lazy" />` : ""}
//               <div class="card-body">
//                 ${p.badge_text ? `<span class="badge-pill">${p.badge_text}</span>` : ""}
//                 <div class="card-meta">${p.event_date || (p.created_at || "").slice(0, 10)}</div>
//                 <h3>${currentLang === "km" ? p.title_km || p.title_en : p.title_en}</h3>
//                 <p>${currentLang === "km" ? p.content_km || "" : p.content_en || ""}</p>
//               </div>
//             </a>
//           `
//                   )
//                   .join("")
//               : `<p style="color:var(--muted);">${emptyText}</p>`
//           }
//         </div>
//       </section>
//     `;
//     })
//     .join("");

//   cats.filter((c) => c.display_mode === "carousel").forEach((cat) => initCarousel(cat.slug));
// }

// function initCarousel(slug) {
//   const track = document.getElementById(`track-${slug}`);
//   const dotsEl = document.getElementById(`dots-${slug}`);
//   const viewport = document.getElementById(`vp-${slug}`);
//   if (!track) return;

//   const dbItems = allPosts
//     .filter((p) => p.category === slug)
//     .map((p) => ({
//       badge: p.badge_text || slug.toUpperCase(),
//       title: currentLang === "km" ? p.title_km || p.title_en : p.title_en,
//       desc: currentLang === "km" ? p.content_km || "" : p.content_en || "",
//       img: p.gdrive_image_id ? `${API_BASE}/api/image/${encodeURIComponent(p.gdrive_image_id)}` : "",
//       pdfId: p.pdf_gdrive_id || "",
//     }));

//   if (!dbItems.length) {
//     track.innerHTML = `<p style="color:var(--muted); padding:1rem 0;">${
//       currentLang === "km" ? "មិនទាន់មានកម្មវិធីសិក្សានៅឡើយទេ។" : "No programs published yet."
//     }</p>`;
//     return;
//   }

//   track.innerHTML = dbItems
//     .map(
//       (c) => `
//     <article class="course-card">
//       <div class="course-thumb">
//         ${c.img ? `<img src="${c.img}" alt="${c.title}" loading="lazy" />` : ""}
//         <span class="credit-badge">${c.badge}</span>
//       </div>
//       <div class="course-body">
//         <h3>${c.title}</h3>
//         <p>${c.desc}</p>
//         <button class="btn-sm" onclick="openPdfModal(${JSON.stringify(c.title).replace(/"/g, "&quot;")}, ${JSON.stringify(c.pdfId).replace(/"/g, "&quot;")})">${
//           currentLang === "km" ? "មើលព័ត៌មានលម្អិត" : "View Detail"
//         }</button>
//       </div>
//     </article>
//   `
//     )
//     .join("");

//   let index = 0;
//   let timer = null;
//   function visibleCount() {
//     return window.innerWidth <= 768 ? 1 : window.innerWidth <= 1100 ? 2 : 4;
//   }
//   function update() {
//     const maxIdx = Math.max(0, dbItems.length - visibleCount());
//     if (index > maxIdx) index = 0;
//     if (index < 0) index = maxIdx;
//     const card = track.querySelector(".course-card");
//     if (!card) return;
//     track.style.transform = `translateX(${-index * (card.getBoundingClientRect().width + 20)}px)`;
//     dotsEl.innerHTML = Array.from({ length: maxIdx + 1 })
//       .map((_, i) => `<button class="carousel-dot ${i === index ? "active" : ""}" data-i="${i}"></button>`)
//       .join("");
//     dotsEl.querySelectorAll(".carousel-dot").forEach((d) => {
//       d.onclick = () => {
//         index = Number(d.dataset.i);
//         update();
//       };
//     });
//   }
//   function startAuto() {
//     clearInterval(timer);
//     timer = setInterval(() => {
//       index += 1;
//       update();
//     }, 3500);
//   }
//   const prevBtn = document.querySelector(`[data-prev="${slug}"]`);
//   const nextBtn = document.querySelector(`[data-next="${slug}"]`);
//   if (prevBtn) prevBtn.onclick = () => { index -= 1; update(); startAuto(); };
//   if (nextBtn) nextBtn.onclick = () => { index += 1; update(); startAuto(); };
//   if (viewport) {
//     viewport.addEventListener("mouseenter", () => clearInterval(timer));
//     viewport.addEventListener("mouseleave", startAuto);
//   }
//   window.addEventListener("resize", update);
//   update();
//   startAuto();
// }

// async function init() {
//   const yearEl = document.getElementById("year");
//   if (yearEl) yearEl.textContent = new Date().getFullYear();

//   document.getElementById("lang-toggle")?.addEventListener("click", () => {
//     currentLang = currentLang === "en" ? "km" : "en";
//     localStorage.setItem("lang", currentLang);
//     applyTranslations();
//     renderStaffGroups();
//     renderStaff(activeStaffLevel);
//     renderDynamicCategories();
//   });

//   applyTranslations();
//   setupFloatingDockScroll();

//   try {
//     if (API_BASE && !API_BASE.includes("YOUR-SUBDOMAIN")) {
//       const [catRes, postRes, menuRes] = await Promise.all([
//         fetch(`${API_BASE}/api/categories`),
//         fetch(`${API_BASE}/api/posts`),
//         fetch(`${API_BASE}/api/menus`),
//       ]);
//       if (catRes.ok) allCategories = await catRes.json();
//       if (postRes.ok) allPosts = await postRes.json();
//       if (menuRes.ok) allMenus = await menuRes.json();
//       renderQuickMenus();
//     }
//   } catch (err) {
//     console.warn("Could not load API data:", err);
//   }

//   await loadDynamicStaffGroups();
//   await loadSiteSettings();
//   renderDynamicCategories();
// }

// async function loadSiteSettings() {
//   if (!API_BASE || API_BASE.includes("YOUR-SUBDOMAIN")) return;
//   try {
//     const res = await fetch(`${API_BASE}/api/settings`);
//     if (!res.ok) return;
//     const s = await res.json();
//     if (!s) return;

//     const isKm = currentLang === "km";

//     // Update Welcome Title & Description from Supabase if saved
//     const welcomeTitle = document.querySelector("[data-i18n='welcome_title']");
//     const welcomeDesc = document.querySelector("[data-i18n='welcome_desc']");
//     if (welcomeTitle) {
//       const t = isKm ? (s.welcome_title_km || s.welcome_title_en) : (s.welcome_title_en || s.welcome_title_km);
//       if (t) welcomeTitle.textContent = t;
//     }
//     if (welcomeDesc) {
//       const d = isKm ? (s.welcome_desc_km || s.welcome_desc_en) : (s.welcome_desc_en || s.welcome_desc_km);
//       if (d) welcomeDesc.textContent = d;
//     }

//     // Update Welcome Image from Google Drive proxy
//     if (s.welcome_image_id) {
//       const welcomeImg = document.querySelector(".welcome-image img, .welcome-media img, #welcome-img");
//       if (welcomeImg) {
//         welcomeImg.src = `${API_BASE}/api/image/${encodeURIComponent(s.welcome_image_id)}`;
//       }
//     }
//   } catch (e) {
//     console.warn("Could not load site settings:", e);
//   }
// }

// init();

const API_BASE = window.APP_CONFIG?.API_BASE || "";
let currentLang = localStorage.getItem("lang") || "en";
let allCategories = [];
let allPosts = [];
let allMenus = [];
let cachedStaffGroups = [];
let activeStaffLevel = "management";

const ICON_MAP = {
  cap: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  user: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>`,
  users: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  book: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  news: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="12" x2="13" y2="12"/></svg>`,
  building: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/></svg>`,
  faculty: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h20"/><path d="M4 20V10l8-6 8 6v10"/></svg>`,
  code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><polyline points="9 9 7 11 9 13"/><polyline points="15 9 17 11 15 13"/></svg>`,
  file: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
};

const quickItems = [
  { label: "CURRICULUM", km: "កម្មវិធីសិក្សា", href: "#cat-program", icon: ICON_MAP.cap },
  { label: "LECTURERS", km: "សាស្ត្រាចារ្យ", href: "#staff", icon: ICON_MAP.user },
  { label: "PUBLICATIONS", km: "ការបោះពុម្ពផ្សាយ", href: "#dynamic-categories", icon: ICON_MAP.book },
  { label: "NEWS & EVENTS", km: "ព័ត៌មាន & ព្រឹត្តិការណ៍", href: "#cat-news", icon: ICON_MAP.news },
  { label: "ABOUT RTTC", km: "អំពីវិទ្យាស្ថាន", href: "about.html", icon: ICON_MAP.building },
  { label: "FACULTIES", km: "មហាវិទ្យាល័យ", href: "#staff", icon: ICON_MAP.faculty },
  { label: "ACCESS LMS", km: "ប្រព័ន្ធ LMS", href: "#cat-program", icon: ICON_MAP.code },
  { label: "ACCESS E-LIBRARY", km: "បណ្ណាល័យអេឡិចត្រូនិក", href: "#dynamic-categories", icon: ICON_MAP.file },
];

const defaultCategories = [
  { slug: "program", name_km: "កម្មវិធីសិក្សា និងធនធាន", name_en: "Curriculum & Resources", display_mode: "carousel" },
  { slug: "news", name_km: "ព័ត៌មានថ្មីៗ", name_en: "Latest News", display_mode: "grid" },
  { slug: "event", name_km: "ព្រឹត្តិការណ៍ខាងមុខ", name_en: "Upcoming Events", display_mode: "list" },
];

const translations = {
  en: {
    brand: "RTTC Prey Veng",
    nav_about: "About",
    nav_staff: "Lecturers",
    nav_programs: "Sections",
    hero_title: "Developing Quality Educators for the Future",
    hero_desc: "A center of excellence for teacher training, educational research, and lifelong professional development.",
    hero_cta: "Explore Programs",
    stat_faculty: "Faculty Members",
    stat_courses: "Academic Courses",
    stat_pubs: "Publications & Research",
    stat_innovations: "Student Innovations",
    welcome_title: "WELCOME TO REGIONAL TEACHER TRAINING CENTER (RTTC Prey Veng)",
    welcome_desc: "We offer bachelor-level education programs for Primary and Lower Secondary Teacher Education (12+4) and (BA+1). We conduct educational research and develop innovative digital learning systems.",
    welcome_cta: "Read Full History & Mission →",
    staff_eyebrow: "OUR ACADEMIC STAFF",
    staff_title: "FEATURED LECTURERS & MANAGEMENT",
    toggle: "ខ្មែរ",
  },
  km: {
    brand: "មជ្ឈមណ្ឌលគរុកោសល្យភូមិភាគ ព្រៃវែង",
    nav_about: "អំពីយើង",
    nav_staff: "សាស្ត្រាចារ្យ",
    nav_programs: "ផ្នែកនានា",
    hero_title: "បណ្តុះបណ្តាលគ្រូបង្រៀនប្រកបដោយគុណភាព",
    hero_desc: "មជ្ឈមណ្ឌលឧត្តមភាពក្នុងការអប់រំ ការស្រាវជ្រាវ និងការអភិវឌ្ឍវិជ្ជាជីវៈគ្រូបង្រៀន។",
    hero_cta: "ស្វែងយល់ពីកម្មវិធីសិក្សា",
    stat_faculty: "សាស្ត្រាចារ្យ & បុគ្គលិក",
    stat_courses: "មុខវិជ្ជាសិក្សា",
    stat_pubs: "ការបោះពុម្ពផ្សាយ",
    stat_innovations: "នវានុវត្តន៍និស្សិត",
    welcome_title: "សូមស្វាគមន៍មកកាន់មជ្ឈមណ្ឌលគរុកោសល្យភូមិភាគ ព្រៃវែង",
    welcome_desc: "យើងខ្ញុំផ្តល់ជូនកម្មវិធីបណ្តុះបណ្តាលបរិញ្ញាបត្រអប់រំ (១២+៤) និង (បរិញ្ញាបត្រ+១)។",
    welcome_cta: "អានប្រវត្តិ និងបេសកកម្ម →",
    staff_eyebrow: "បុគ្គលិកសិក្សា",
    staff_title: "គណៈគ្រប់គ្រង និងសាស្ត្រាចារ្យ",
    toggle: "EN",
  },
};

function applyTranslations() {
  const dict = translations[currentLang] || translations.en;
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) toggleBtn.textContent = dict.toggle;
  renderQuickMenus();
}

function renderQuickMenus() {
  const menuEl = document.getElementById("quick-menu");
  const dockEl = document.getElementById("osx-dock");
  if (!menuEl || !dockEl) return;

  const navEl = document.getElementById("nav-links");
  const dynamicNav = allMenus.filter((m) => m.menu_type === "nav");
  if (navEl && dynamicNav.length) {
    const langBtn = document.getElementById("lang-toggle");
    navEl.innerHTML =
      dynamicNav
        .map((m) => `<li><a href="${m.href}">${currentLang === "km" ? m.label_km || m.label_en : m.label_en}</a></li>`)
        .join("") + `<li></li>`;
    if (langBtn) navEl.lastElementChild.appendChild(langBtn);
  }

  const dynamicFloat = allMenus
    .filter((m) => m.menu_type === "floating")
    .map((m) => ({
      label: m.label_en,
      km: m.label_km || m.label_en,
      href: m.href,
      icon: ICON_MAP[m.icon_key] || ICON_MAP.book,
    }));
  const activeQuick = dynamicFloat.length ? dynamicFloat : quickItems;

  menuEl.innerHTML = activeQuick
    .map(
      (item) => `
    <a href="${item.href}" class="quick-item">
      <div class="quick-icon">${item.icon}</div>
      <span class="quick-label">${currentLang === "km" ? item.km : item.label}</span>
    </a>
  `
    )
    .join("");

  dockEl.innerHTML = activeQuick
    .map(
      (item) => `
    <a href="${item.href}" class="dock-item" data-tooltip="${currentLang === "km" ? item.km : item.label}">
      ${item.icon}
      <span class="dock-dot"></span>
    </a>
  `
    )
    .join("");

  const dockItems = Array.from(dockEl.querySelectorAll(".dock-item"));
  let rafId = null;

  dockEl.onmousemove = (e) => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      const mouseX = e.clientX;
      dockItems.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const distance = Math.abs(mouseX - centerX);
        const radius = 140;
        const influence = distance < radius ? Math.cos((distance / radius) * (Math.PI / 2)) : 0;
        const scale = 1 + influence * 0.48;
        const lift = influence * 16;
        const spread = influence * 6;
        el.style.transform = `translateY(${-lift}px) scale(${scale})`;
        el.style.margin = `0 ${spread}px`;
      });
    });
  };

  dockEl.onmouseleave = () => {
    if (rafId) cancelAnimationFrame(rafId);
    dockItems.forEach((el) => {
      el.style.transform = "translateY(0) scale(1)";
      el.style.margin = "0px";
    });
  };
}

function setupFloatingDockScroll() {
  const anchor = document.getElementById("quick-menu-anchor");
  const footer = document.getElementById("footer");
  const dock = document.getElementById("osx-dock");
  if (!anchor || !footer || !dock) return;

  function update() {
    const pastMenu = anchor.getBoundingClientRect().bottom < 40;
    const atFooter = footer.getBoundingClientRect().top <= window.innerHeight - 20;
    dock.classList.toggle("visible", pastMenu && !atFooter);
  }
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

function renderStaff(level = "management") {
  const grid = document.getElementById("staff-grid");
  if (!grid) return;

  const dbStaff = allPosts
    .filter((p) => p.category === "faculty" && (p.sub_category || "management") === level)
    .map((p) => ({
      id: p.id,
      name: currentLang === "km" ? p.title_km || p.title_en : p.title_en,
      title: "",
      role: p.badge_text || (currentLang === "km" ? "សាស្ត្រាចារ្យ" : "Lecturer"),
      degree: currentLang === "km" ? p.content_km || p.content_en : p.content_en,
      img: p.gdrive_image_id
        ? `${API_BASE}/api/image/${encodeURIComponent(p.gdrive_image_id)}`
        : "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      email: p.email || "prey.veng.rttc@moeys.gov.kh",
    }));

  if (!dbStaff.length) {
    grid.innerHTML = `<p style="grid-column:1/-1; color:var(--muted); text-align:center; padding:1.5rem 0;">${
      currentLang === "km" ? "មិនទាន់មានទិន្នន័យសាស្ត្រាចារ្យនៅឡើយទេ។" : "No faculty profiles published yet."
    }</p>`;
    return;
  }

  grid.innerHTML = dbStaff
    .map((person) => {
      const url = `profile.html?id=${encodeURIComponent(person.id)}`;
      return `
      <article class="staff-card">
        <img class="staff-avatar" src="${person.img}" alt="${person.name}" loading="lazy" />
        <div class="staff-name">${person.name}</div>
        <div class="staff-title">${person.title || ""}</div>
        <div class="staff-role">${person.role || ""}</div>
        <div class="staff-degree">${person.degree || ""}</div>
        <div class="staff-footer">
          <a href="mailto:${person.email}">✉</a>
          <a href="${url}">${currentLang === "km" ? "ប្រវត្តិរូប ›" : "Profile ›"}</a>
        </div>
      </article>
    `;
    })
    .join("");
}

function renderStaffGroups() {
  const tabsWrap = document.querySelector(".staff-tabs, .level-tabs");
  if (!tabsWrap || !cachedStaffGroups.length) return;

  const isKm = currentLang === "km";
  const activeLabel = isKm ? "សកម្ម" : "ACTIVE";
  const selectLabel = isKm ? "ជ្រើសរើស" : "SELECT";

  if (!activeStaffLevel && cachedStaffGroups[0]) {
    activeStaffLevel = cachedStaffGroups[0].slug;
  }

  tabsWrap.innerHTML = cachedStaffGroups
    .map((g) => {
      const isActive = g.slug === activeStaffLevel;
      const title = isKm ? g.name_km || g.name_en : g.name_en;
      const subtitle = isKm ? g.subtitle_km || g.subtitle_en : g.subtitle_en;
      const icon = ICON_MAP[g.icon_key] || ICON_MAP.user;
      return `
        <button class="staff-tab level-tab ${isActive ? "active" : ""}" data-level="${g.slug}">
          <div class="tab-icon">${icon}</div>
          <div>
            <strong>${title}</strong>
            <span>${subtitle}</span>
          </div>
          <span class="tab-badge tab-pill">${isActive ? activeLabel : selectLabel}</span>
        </button>
      `;
    })
    .join("");

  tabsWrap.querySelectorAll("[data-level]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStaffLevel = btn.dataset.level;
      renderStaffGroups();
      renderStaff(activeStaffLevel);
    });
  });
}

async function loadDynamicStaffGroups() {
  try {
    const res = await fetch(`${API_BASE}/api/staff-groups`);
    if (!res.ok) return;
    const groups = await res.json();
    if (!Array.isArray(groups) || !groups.length) return;
    cachedStaffGroups = groups;
    activeStaffLevel = groups[0].slug;
    renderStaffGroups();
    renderStaff(activeStaffLevel);
  } catch (e) {
    console.warn("Could not load staff groups:", e);
  }
}

// Read-Only PDF Modal
window.openPdfModal = function (title, pdfId) {
  const modal = document.getElementById("pdf-modal");
  const frame = document.getElementById("pdf-frame");
  if (!modal || !frame) return;
  document.getElementById("pdf-modal-title").textContent = `${title} (Read-Only)`;
  if (pdfId && API_BASE && !API_BASE.includes("YOUR-SUBDOMAIN")) {
    frame.src = `${API_BASE}/api/pdf/${encodeURIComponent(pdfId)}#toolbar=0&navpanes=0&scrollbar=0`;
  } else {
    frame.src = "about:blank";
  }
  modal.classList.add("open");
};

document.getElementById("pdf-modal-close")?.addEventListener("click", () => {
  document.getElementById("pdf-modal")?.classList.remove("open");
  const frame = document.getElementById("pdf-frame");
  if (frame) frame.src = "about:blank";
});

// function renderDynamicCategories() {
//   const container = document.getElementById("dynamic-categories");
//   if (!container) return;

//   const cats = (allCategories.length ? allCategories : defaultCategories).filter((c) => c.slug !== "faculty");
//   const emptyText = currentLang === "km" ? "មិនទាន់មានអត្ថបទនៅឡើយទេ។" : "No posts published yet.";

//   container.innerHTML = cats
//     .map((cat) => {
//       const title = currentLang === "km" ? cat.name_km || cat.name_en : cat.name_en;
//       const mode = cat.display_mode || "grid";
//       const posts = allPosts.filter((p) => p.category === cat.slug);

//       if (mode === "carousel") {
//         return `
//         <section id="cat-${cat.slug}" class="surface-box">
//           <div class="section-header-row">
//             <div><div class="eyebrow">RESOURCES</div><h2 class="gradient-heading" style="margin-bottom:0;">${title}</h2></div>
//             <div class="carousel-controls">
//               <button class="carousel-btn" data-prev="${cat.slug}">‹</button>
//               <button class="carousel-btn" data-next="${cat.slug}">›</button>
//             </div>
//           </div>
//           <div class="carousel-viewport" id="vp-${cat.slug}"><div class="carousel-track" id="track-${cat.slug}"></div></div>
//           <div class="carousel-dots" id="dots-${cat.slug}"></div>
//         </section>
//       `;
//       }

//       if (mode === "list") {
//         return `
//         <section id="cat-${cat.slug}" class="surface-box">
//           <div class="section-header-row"><div><div class="eyebrow">${cat.slug.toUpperCase()}</div><h2 class="gradient-heading" style="margin-bottom:0;">${title}</h2></div></div>
//           <div class="list-view">
//             ${
//               posts.length
//                 ? posts
//                     .map(
//                       (p) => `
//               <a href="post.html?id=${encodeURIComponent(p.id)}" class="list-card ${p.gdrive_image_id ? "" : "no-img"}">
//                 ${p.gdrive_image_id ? `<img src="${API_BASE}/api/image/${encodeURIComponent(p.gdrive_image_id)}" alt="" loading="lazy" />` : ""}
//                 <div class="card-body">
//                   ${p.badge_text ? `<span class="badge-pill">${p.badge_text}</span>` : ""}
//                   <div class="card-meta">${p.event_date || (p.created_at || "").slice(0, 10)}</div>
//                   <h3>${currentLang === "km" ? p.title_km || p.title_en : p.title_en}</h3>
//                   <p>${currentLang === "km" ? p.content_km || "" : p.content_en || ""}</p>
//                 </div>
//               </a>
//             `
//                     )
//                     .join("")
//                 : `<p style="color:var(--muted);">${emptyText}</p>`
//             }
//           </div>
//         </section>
//       `;
//       }

//       return `
//       <section id="cat-${cat.slug}" class="surface-box">
//         <div class="section-header-row"><div><div class="eyebrow">${cat.slug.toUpperCase()}</div><h2 class="gradient-heading" style="margin-bottom:0;">${title}</h2></div></div>
//         <div class="grid">
//           ${
//             posts.length
//               ? posts
//                   .map(
//                     (p) => `
//             <a href="post.html?id=${encodeURIComponent(p.id)}" class="card">
//               ${p.gdrive_image_id ? `<img src="${API_BASE}/api/image/${encodeURIComponent(p.gdrive_image_id)}" alt="" loading="lazy" />` : ""}
//               <div class="card-body">
//                 ${p.badge_text ? `<span class="badge-pill">${p.badge_text}</span>` : ""}
//                 <div class="card-meta">${p.event_date || (p.created_at || "").slice(0, 10)}</div>
//                 <h3>${currentLang === "km" ? p.title_km || p.title_en : p.title_en}</h3>
//                 <p>${currentLang === "km" ? p.content_km || "" : p.content_en || ""}</p>
//               </div>
//             </a>
//           `
//                   )
//                   .join("")
//               : `<p style="color:var(--muted);">${emptyText}</p>`
//           }
//         </div>
//       </section>
//     `;
//     })
//     .join("");

//   cats.filter((c) => c.display_mode === "carousel").forEach((cat) => initCarousel(cat.slug));
// }

//Old code work with post no embeded

function getPostUrl(p) {
  const title = `${p.title_en || ""} ${p.title_km || ""}`;

  // 1. Primary Teacher Education (12+4)
  if (/primary.*12\+4|បឋម.*១២\+៤/i.test(title)) {
    return "12_4_syllabus.html";
  }
  // 2. Lower Secondary Teacher Education (12+4)
  if (/(lower\s*secondary|secondary).*12\+4|មធ្យម.*១២\+៤/i.test(title)) {
    return "lower_secondary_12_4_syllabus.html";
  }
  // 3. Lower Secondary Teacher Education (BA+1)
  if (/(lower\s*secondary|secondary).*(ba\+1|bachelor\+1)|មធ្យម.*(បរិញ្ញាបត្រ\+១|ba\+1)/i.test(title)) {
    return "lower_secondary_ba1_syllabus.html";
  }
  // 4. Primary Teacher Education (BA+1)
  if (/primary.*(ba\+1|bachelor\+1)|បឋម.*(បរិញ្ញាបត្រ\+១|ba\+1)/i.test(title)) {
    return "primary_ba1_syllabus.html";
  }

  return `post.html?id=${encodeURIComponent(p.id)}`;
}

function renderDynamicCategories() {
  const container = document.getElementById("dynamic-categories");
  if (!container) return;

  const cats = (allCategories.length ? allCategories : defaultCategories).filter((c) => c.slug !== "faculty");
  const emptyText = currentLang === "km" ? "មិនទាន់មានអត្ថបទនៅឡើយទេ។" : "No posts published yet.";

  container.innerHTML = cats
    .map((cat) => {
      const title = currentLang === "km" ? cat.name_km || cat.name_en : cat.name_en;
      const mode = cat.display_mode || "grid";
      const posts = allPosts.filter((p) => p.category === cat.slug);

      if (mode === "carousel") {
        return `
        <section id="cat-${cat.slug}" class="surface-box">
          <div class="section-header-row">
            <div><div class="eyebrow">RESOURCES</div><h2 class="gradient-heading" style="margin-bottom:0;">${title}</h2></div>
            <div class="carousel-controls">
              <button class="carousel-btn" data-prev="${cat.slug}">‹</button>
              <button class="carousel-btn" data-next="${cat.slug}">›</button>
            </div>
          </div>
          <div class="carousel-viewport" id="vp-${cat.slug}"><div class="carousel-track" id="track-${cat.slug}"></div></div>
          <div class="carousel-dots" id="dots-${cat.slug}"></div>
        </section>
      `;
      }

      if (mode === "list") {
        return `
        <section id="cat-${cat.slug}" class="surface-box">
          <div class="section-header-row"><div><div class="eyebrow">${cat.slug.toUpperCase()}</div><h2 class="gradient-heading" style="margin-bottom:0;">${title}</h2></div></div>
          <div class="list-view">
            ${
              posts.length
                ? posts
                    .map(
                      (p) => `
              <a href="${getPostUrl(p)}" class="list-card ${p.gdrive_image_id ? "" : "no-img"}">
                ${p.gdrive_image_id ? `<img src="${API_BASE}/api/image/${encodeURIComponent(p.gdrive_image_id)}" alt="" loading="lazy" />` : ""}
                <div class="card-body">
                  ${p.badge_text ? `<span class="badge-pill">${p.badge_text}</span>` : ""}
                  <div class="card-meta">${p.event_date || (p.created_at || "").slice(0, 10)}</div>
                  <h3>${currentLang === "km" ? p.title_km || p.title_en : p.title_en}</h3>
                  <p>${currentLang === "km" ? p.content_km || "" : p.content_en || ""}</p>
                </div>
              </a>
            `
                    )
                    .join("")
                : `<p style="color:var(--muted);">${emptyText}</p>`
            }
          </div>
        </section>
      `;
      }

      return `
      <section id="cat-${cat.slug}" class="surface-box">
        <div class="section-header-row"><div><div class="eyebrow">${cat.slug.toUpperCase()}</div><h2 class="gradient-heading" style="margin-bottom:0;">${title}</h2></div></div>
        <div class="grid">
          ${
            posts.length
              ? posts
                  .map(
                    (p) => `
            <a href="${getPostUrl(p)}" class="card">
              ${p.gdrive_image_id ? `<img src="${API_BASE}/api/image/${encodeURIComponent(p.gdrive_image_id)}" alt="" loading="lazy" />` : ""}
              <div class="card-body">
                ${p.badge_text ? `<span class="badge-pill">${p.badge_text}</span>` : ""}
                <div class="card-meta">${p.event_date || (p.created_at || "").slice(0, 10)}</div>
                <h3>${currentLang === "km" ? p.title_km || p.title_en : p.title_en}</h3>
                <p>${currentLang === "km" ? p.content_km || "" : p.content_en || ""}</p>
              </div>
            </a>
          `
                  )
                  .join("")
              : `<p style="color:var(--muted);">${emptyText}</p>`
          }
        </div>
      </section>
    `;
    })
    .join("");

  cats.filter((c) => c.display_mode === "carousel").forEach((cat) => initCarousel(cat.slug));
}

function initCarousel(slug) {
  const track = document.getElementById(`track-${slug}`);
  const dotsEl = document.getElementById(`dots-${slug}`);
  const viewport = document.getElementById(`vp-${slug}`);
  if (!track) return;

  const dbItems = allPosts
    .filter((p) => p.category === slug)
    .map((p) => ({
      badge: p.badge_text || slug.toUpperCase(),
      title: currentLang === "km" ? p.title_km || p.title_en : p.title_en,
      desc: currentLang === "km" ? p.content_km || "" : p.content_en || "",
      img: p.gdrive_image_id ? `${API_BASE}/api/image/${encodeURIComponent(p.gdrive_image_id)}` : "",
      pdfId: p.pdf_gdrive_id || "",
    }));

  if (!dbItems.length) {
    track.innerHTML = `<p style="color:var(--muted); padding:1rem 0;">${
      currentLang === "km" ? "មិនទាន់មានកម្មវិធីសិក្សានៅឡើយទេ។" : "No programs published yet."
    }</p>`;
    return;
  }

  track.innerHTML = dbItems
    .map(
      (c) => `
    <article class="course-card">
      <div class="course-thumb">
        ${c.img ? `<img src="${c.img}" alt="${c.title}" loading="lazy" />` : ""}
        <span class="credit-badge">${c.badge}</span>
      </div>
      <div class="course-body">
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
        <button class="btn-sm" onclick="openPdfModal(${JSON.stringify(c.title).replace(/"/g, "&quot;")}, ${JSON.stringify(c.pdfId).replace(/"/g, "&quot;")})">${
          currentLang === "km" ? "មើលព័ត៌មានលម្អិត" : "View Detail"
        }</button>
      </div>
    </article>
  `
    )
    .join("");

  let index = 0;
  let timer = null;
  function visibleCount() {
    return window.innerWidth <= 768 ? 1 : window.innerWidth <= 1100 ? 2 : 4;
  }
  function update() {
    const maxIdx = Math.max(0, dbItems.length - visibleCount());
    if (index > maxIdx) index = 0;
    if (index < 0) index = maxIdx;
    const card = track.querySelector(".course-card");
    if (!card) return;
    track.style.transform = `translateX(${-index * (card.getBoundingClientRect().width + 20)}px)`;
    dotsEl.innerHTML = Array.from({ length: maxIdx + 1 })
      .map((_, i) => `<button class="carousel-dot ${i === index ? "active" : ""}" data-i="${i}"></button>`)
      .join("");
    dotsEl.querySelectorAll(".carousel-dot").forEach((d) => {
      d.onclick = () => {
        index = Number(d.dataset.i);
        update();
      };
    });
  }
  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => {
      index += 1;
      update();
    }, 3500);
  }
  const prevBtn = document.querySelector(`[data-prev="${slug}"]`);
  const nextBtn = document.querySelector(`[data-next="${slug}"]`);
  if (prevBtn) prevBtn.onclick = () => { index -= 1; update(); startAuto(); };
  if (nextBtn) nextBtn.onclick = () => { index += 1; update(); startAuto(); };
  if (viewport) {
    viewport.addEventListener("mouseenter", () => clearInterval(timer));
    viewport.addEventListener("mouseleave", startAuto);
  }
  window.addEventListener("resize", update);
  update();
  startAuto();
}

async function loadSiteSettings() {
  if (!API_BASE || API_BASE.includes("YOUR-SUBDOMAIN")) return;
  try {
    const res = await fetch(`${API_BASE}/api/settings`);
    if (!res.ok) return;
    const s = await res.json();
    if (!s) return;

    const isKm = currentLang === "km";

    // Update Welcome Title & Description from Supabase if saved
    const welcomeTitle = document.querySelector("[data-i18n='welcome_title']");
    const welcomeDesc = document.querySelector("[data-i18n='welcome_desc']");
    if (welcomeTitle) {
      const t = isKm ? (s.welcome_title_km || s.welcome_title_en) : (s.welcome_title_en || s.welcome_title_km);
      if (t) welcomeTitle.textContent = t;
    }
    if (welcomeDesc) {
      const d = isKm ? (s.welcome_desc_km || s.welcome_desc_en) : (s.welcome_desc_en || s.welcome_desc_km);
      if (d) welcomeDesc.textContent = d;
    }

    // Update Welcome Image from Google Drive proxy
    if (s.welcome_image_id) {
      const welcomeImg = document.querySelector(".welcome-image img, .welcome-media img, #welcome-img, .welcome-section img, .welcome-card img");
      if (welcomeImg) {
        welcomeImg.src = `${API_BASE}/api/image/${encodeURIComponent(s.welcome_image_id)}`;
      }
    }
  } catch (e) {
    console.warn("Could not load site settings:", e);
  }
}

async function init() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "km" : "en";
    localStorage.setItem("lang", currentLang);
    applyTranslations();
    loadSiteSettings();
    renderStaffGroups();
    renderStaff(activeStaffLevel);
    renderDynamicCategories();
  });

  applyTranslations();
  setupFloatingDockScroll();

  try {
    if (API_BASE && !API_BASE.includes("YOUR-SUBDOMAIN")) {
      const [catRes, postRes, menuRes] = await Promise.all([
        fetch(`${API_BASE}/api/categories`),
        fetch(`${API_BASE}/api/posts`),
        fetch(`${API_BASE}/api/menus`),
      ]);
      if (catRes.ok) allCategories = await catRes.json();
      if (postRes.ok) allPosts = await postRes.json();
      if (menuRes.ok) allMenus = await menuRes.json();
      renderQuickMenus();
    }
  } catch (err) {
    console.warn("Could not load API data:", err);
  }

  await loadDynamicStaffGroups();
  await loadSiteSettings();
  renderDynamicCategories();
}

init();
