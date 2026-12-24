(function initKhmerClock() {
  const target = document.getElementById("khmer-datetime");
  if (!target) return;

  const khDigits = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];
  const toKh = (num) => String(num).replace(/\d/g, (d) => khDigits[Number(d)]);

  const khDays = ["អាទិត្យ", "ចន្ទ", "អង្គារ", "ពុធ", "ព្រហស្បតិ៍", "សុក្រ", "សៅរ៍"];
  const khMonths = ["មករា", "កុម្ភៈ", "មីនា", "មេសា", "ឧសភា", "មិថុនា", "កក្កដា", "សីហា", "កញ្ញា", "តុលា", "វិច្ឆិកា", "ធ្នូ"];
  const khLunarMonths = ["មិគសិរ", "បុស្ស", "មាឃ", "ផល្គុន", "ចេត្រ", "ពិសាខ", "ជេស្ឋ", "អាសាឍ", "ស្រាពណ៍", "ភទ្របទ", "អស្សុជ", "កត្តិក"];
  const khZodiac = ["ជូត", "ឆ្លូវ", "ខាល", "ថោះ", "រោង", "ម្សាញ់", "មមី", "មមែ", "វក", "រកា", "ច", "កុរ"];
  const khSak = ["សំរឹទ្ធិស័ក", "ឯកស័ក", "ទោស័ក", "ត្រីស័ក", "ចត្វាស័ក", "បញ្ចស័ក", "ឆស័ក", "សប្តស័ក", "អដ្ឋស័ក", "នព្វស័ក"];

  // Compute Khmer lunar day (កើត / រោច) and lunar month from a UTC+7 date
  function getLunarInfo(khDate) {
    // Reference anchor: 2026-12-24 -> ១៣កើត ខែស្រាពណ៍ (13 កើត)
    // Using synodic month approximation (29.530588 days) anchored to 2026-12-12 00:00 +07 (1 កើត)
    const anchorMs = Date.UTC(2026, 11, 12, 0, 0, 0);
    const currMs = Date.UTC(khDate.getFullYear(), khDate.getMonth(), khDate.getDate(), 0, 0, 0);
    const diffDays = Math.floor((currMs - anchorMs) / 86400000);
    const synodic = 29.530588;

    let cycleDay = ((diffDays % synodic) + synodic) % synodic;
    let lunarDayNum = Math.floor(cycleDay) + 1;
    let phase = "កើត";
    if (lunarDayNum > 15) {
      lunarDayNum = lunarDayNum - 15;
      phase = "រោច";
    }

    const monthsOffset = Math.floor(diffDays / synodic);
    const baseMonthIndex = 8; // ស្រាពណ៍
    const lunarMonthIndex = ((baseMonthIndex + monthsOffset) % 12 + 12) % 12;

    return {
      dayStr: `${toKh(lunarDayNum)}${phase}`,
      monthName: khLunarMonths[lunarMonthIndex],
    };
  }

  function update() {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const kh = new Date(utc + 7 * 3600000);

    const dayName = khDays[kh.getDay()];
    const day = toKh(kh.getDate());
    const monthName = khMonths[kh.getMonth()];
    const yearAD = kh.getFullYear();
    const yearBE = yearAD + 544; // 2026 -> ២៥៧០

    // Zodiac & Sak (aligned with Khmer New Year: 2026 -> ឆ្នាំមមី អដ្ឋស័ក)
    const zodiac = khZodiac[((yearBE - 2570 + 6) % 12 + 12) % 12];
    const sak = khSak[((yearBE - 2570 + 8) % 10 + 10) % 10];

    const lunar = getLunarInfo(kh);

    const hh = toKh(String(kh.getHours()).padStart(2, "0"));
    const mm = toKh(String(kh.getMinutes()).padStart(2, "0"));
    const ss = toKh(String(kh.getSeconds()).padStart(2, "0"));

    target.innerHTML = `<span class="kh-clock-icon" aria-hidden="true">🕒</span> ថ្ងៃ${dayName} ${lunar.dayStr} ខែ${lunar.monthName} ឆ្នាំ${zodiac} ${sak} ពុទ្ធសករាជ ${toKh(yearBE)} ត្រូវនឹងថ្ងៃទី${day} ខែ${monthName} ឆ្នាំ${toKh(yearAD)} (${hh}:${mm}:${ss})`;
  }

  update();
  setInterval(update, 1000);
})();
