const scales = [
     {
        name: "Planck Length",
        size: "~10^35 TIMES SMALLER",
        svg: `
          <svg viewBox="0 0 200 200" width="200" height="200">
            <defs>
              <radialGradient id="planckGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#fef08a"/>
                <stop offset="45%" stop-color="#38bdf8" stop-opacity="0.7"/>
                <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4,6"/>
            <circle cx="100" cy="100" r="52" fill="url(#planckGlow)"/>
            <circle cx="100" cy="100" r="7" fill="#facc15"/>
          </svg>`
    },
    {
        name: "Quark",
        size: "~10^-19 TIMES SMALLER",
        svg:`
              <svg viewBox="0 0 200 200" width="200" height="200">
            <circle cx="100" cy="100" r="66" fill="none" stroke="#374151" stroke-width="2" stroke-dasharray="5,5"/>
            <path d="M100,56 L142,126 L58,126 Z" fill="none" stroke="#f472b6" stroke-width="3" opacity="0.6"/>
            <circle cx="100" cy="56" r="14" fill="#ec4899"/>
            <circle cx="142" cy="126" r="14" fill="#38bdf8"/>
            <circle cx="58" cy="126" r="14" fill="#22c55e"/>
            <text x="100" y="61" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">u</text>
            <text x="142" y="131" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">u</text>
            <text x="58" y="131" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">d</text>
          </svg>`
    },
    {
        name: "ATOM",
        size: "~10^-10 TIMES SMALLER",
        svg:`
         <svg viewBox="0 0 200 200" width="200" height="200">
            <ellipse cx="100" cy="100" rx="78" ry="28" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
            <ellipse cx="100" cy="100" rx="78" ry="28" fill="none" stroke="#38bdf8" stroke-width="2.5" transform="rotate(60 100 100)"/>
            <ellipse cx="100" cy="100" rx="78" ry="28" fill="none" stroke="#38bdf8" stroke-width="2.5" transform="rotate(-60 100 100)"/>
            <circle cx="100" cy="100" r="14" fill="#f97316"/>
            <circle cx="178" cy="100" r="5" fill="#facc15"/>
            <circle cx="61" cy="32" r="5" fill="#facc15"/>
            <circle cx="61" cy="168" r="5" fill="#facc15"/>
          </svg>`
    },
    {
        name: "DNA",
        size: "~10^-9 TIMES SMALLER",
        svg:`
          <svg viewBox="0 0 200 200" width="200" height="200">
            <path d="M55,20 C145,55 55,95 145,130 C165,138 145,165 55,180" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/>
            <path d="M145,20 C55,55 145,95 55,130 C35,138 55,165 145,180" fill="none" stroke="#a855f7" stroke-width="7" stroke-linecap="round"/>
            <line x1="76" y1="36" x2="124" y2="36" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
            <line x1="88" y1="62" x2="112" y2="62" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
            <line x1="72" y1="90" x2="128" y2="90" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>
            <line x1="86" y1="118" x2="114" y2="118" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
            <line x1="74" y1="146" x2="126" y2="146" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
          </svg>`

    },
    {
        name: "HUMAN CELL",
        size: "~85,000 TIMES SMALLER",
        svg:`
        <svg viewBox="0 0 200 200" width="200" height="200">
            <circle cx="100" cy="100" r="76" fill="#1e3a5f" stroke="#38bdf8" stroke-width="5"/>
            <circle cx="96" cy="96" r="30" fill="#7c3aed" stroke="#c4b5fd" stroke-width="3"/>
            <circle cx="92" cy="92" r="10" fill="#ddd6fe"/>
            <ellipse cx="144" cy="76" rx="14" ry="7" fill="#f97316" transform="rotate(-35 144 76)"/>
            <ellipse cx="58" cy="132" rx="12" ry="6" fill="#22c55e" transform="rotate(25 58 132)"/>
            <circle cx="136" cy="138" r="7" fill="#facc15"/>
            <circle cx="56" cy="68" r="6" fill="#f472b6"/>
          </svg>`
    },
    {
        name: "Human",
        size: "~1.7 m",
        svg: `
          <svg viewBox="0 0 200 200" width="200" height="200">
            <circle cx="100" cy="42" r="18" fill="#38bdf8"/>
            <rect x="78" y="65" width="44" height="62" rx="14" fill="#38bdf8"/>
            <line x1="78" y1="78" x2="48" y2="112" stroke="#38bdf8" stroke-width="12" stroke-linecap="round"/>
            <line x1="122" y1="78" x2="152" y2="112" stroke="#38bdf8" stroke-width="12" stroke-linecap="round"/>
            <line x1="88" y1="125" x2="82" y2="175" stroke="#38bdf8" stroke-width="13" stroke-linecap="round"/>
            <line x1="112" y1="125" x2="118" y2="175" stroke="#38bdf8" stroke-width="13" stroke-linecap="round"/>
          </svg>`
    },
     {
        name: "City",
        size: "~6000 TIMES BIGGER",
        svg: `
          <svg viewBox="0 0 200 200" width="200" height="200">
            <rect x="10" y="160" width="180" height="6" rx="3" fill="#4b5563"/>
            <rect x="20" y="100" width="28" height="60" fill="#60a5fa"/>
            <rect x="54" y="65" width="32" height="95" fill="#38bdf8"/>
            <rect x="92" y="40" width="34" height="120" fill="#0ea5e9"/>
            <rect x="132" y="80" width="26" height="80" fill="#60a5fa"/>
            <rect x="162" y="110" width="20" height="50" fill="#93c5fd"/>
            <rect x="100" y="52" width="6" height="8" fill="#fef08a"/>
            <rect x="112" y="52" width="6" height="8" fill="#fef08a"/>
            <rect x="100" y="70" width="6" height="8" fill="#fef08a"/>
            <rect x="112" y="88" width="6" height="8" fill="#fef08a"/>
            <rect x="62" y="80" width="6" height="8" fill="#fef08a"/>
            <rect x="72" y="96" width="6" height="8" fill="#fef08a"/>
          </svg>`
      },
      {
        name: "Continent",
        size: "~3 × 10^6 TIMES BIGGER",
        svg: `
          <svg viewBox="0 0 200 200" width="200" height="200">
            <path d="M55,35 C85,20 135,28 155,55 C170,75 150,95 142,115 C135,135 125,165 100,178 C80,185 68,162 65,140 C60,115 35,105 32,80 C28,58 38,44 55,35 Z" fill="#22c55e" stroke="#86efac" stroke-width="3"/>
            <path d="M50,70 Q95,60 135,75" stroke="#15803d" stroke-width="3" fill="none" stroke-dasharray="6,4"/>
            <path d="M68,110 Q100,105 128,120" stroke="#15803d" stroke-width="3" fill="none" stroke-dasharray="6,4"/>
            <circle cx="95" cy="90" r="4" fill="#facc15"/>
          </svg>`
      },
      {
        name: "Planet Earth",
        size: "~7.5 × 10^6 TIMES BIGGER",
        svg: `
          <svg viewBox="0 0 200 200" width="200" height="200">
            <circle cx="100" cy="100" r="76" fill="#2563eb"/>
            <path d="M65,55 C85,48 110,60 105,82 C100,100 72,95 62,115 C52,135 45,120 42,95 C40,75 50,60 65,55 Z" fill="#22c55e"/>
            <path d="M120,105 C140,95 162,110 155,132 C148,150 128,155 118,140 C110,128 110,110 120,105 Z" fill="#22c55e"/>
            <ellipse cx="75" cy="65" rx="22" ry="6" fill="rgba(255,255,255,0.45)"/>
            <ellipse cx="135" cy="128" rx="18" ry="5" fill="rgba(255,255,255,0.4)"/>
            <circle cx="100" cy="100" r="76" fill="none" stroke="#60a5fa" stroke-width="3"/>
          </svg>`
      },
      {
        name: "Solar System",
        size: "~5 × 10^12 TIMES BIGGER",
        svg: `
          <svg viewBox="0 0 200 200" width="200" height="200">
            <circle cx="100" cy="100" r="16" fill="#facc15"/>
            <circle cx="100" cy="100" r="32" fill="none" stroke="#374151" stroke-width="1.5"/>
            <circle cx="100" cy="100" r="52" fill="none" stroke="#374151" stroke-width="1.5"/>
            <circle cx="100" cy="100" r="72" fill="none" stroke="#374151" stroke-width="1.5"/>
            <circle cx="100" cy="100" r="90" fill="none" stroke="#374151" stroke-width="1.5"/>
            <circle cx="132" cy="100" r="4" fill="#9ca3af"/>
            <circle cx="62" cy="65" r="5" fill="#38bdf8"/>
            <circle cx="155" cy="148" r="9" fill="#f97316"/>
            <g transform="translate(30, 145)">
              <ellipse cx="0" cy="0" rx="12" ry="4" fill="none" stroke="#fde047" stroke-width="2" transform="rotate(-20)"/>
              <circle cx="0" cy="0" r="6" fill="#eab308"/>
            </g>
          </svg>`
      },
      {
        name: "Milky Way Galaxy",
        size: "~5.6 × 10^20 TIMES BIGGER",
        svg: `
          <svg viewBox="0 0 200 200" width="200" height="200">
            <defs>
              <radialGradient id="core" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#fef08a"/>
                <stop offset="40%" stop-color="#c084fc" stop-opacity="0.7"/>
                <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <circle cx="100" cy="100" r="70" fill="url(#core)"/>
            <path d="M100,100 C130,60 175,80 165,125 C155,165 95,180 60,150" fill="none" stroke="#a855f7" stroke-width="10" stroke-linecap="round" opacity="0.6"/>
            <path d="M100,100 C70,140 25,120 35,75 C45,35 105,20 140,50" fill="none" stroke="#38bdf8" stroke-width="10" stroke-linecap="round" opacity="0.6"/>
            <circle cx="100" cy="100" r="14" fill="#fef9c3"/>
          </svg>`
      },
      {
        name: "Observable Universe",
        size: "~5.2 × 10^26 TIMES BIGGER",
        svg: `
          <svg viewBox="0 0 200 200" width="200" height="200">
            <circle cx="100" cy="100" r="88" fill="#09090b" stroke="#6366f1" stroke-width="2" stroke-dasharray="4,4"/>
            <path d="M40,80 L85,55 L140,70 L160,120 L110,155 L55,135 Z" fill="none" stroke="#818cf8" stroke-width="1.5" opacity="0.6"/>
            <path d="M85,55 L100,100 L160,120 M40,80 L100,100 L110,155" fill="none" stroke="#c084fc" stroke-width="1.5" opacity="0.5"/>
            <circle cx="40" cy="80" r="4" fill="#e879f9"/>
            <circle cx="85" cy="55" r="5" fill="#38bdf8"/>
            <circle cx="140" cy="70" r="4" fill="#facc15"/>
            <circle cx="100" cy="100" r="6" fill="#ffffff"/>
            <circle cx="160" cy="120" r="4" fill="#a855f7"/>
            <circle cx="110" cy="155" r="5" fill="#38bdf8"/>
            <circle cx="55" cy="135" r="4" fill="#f472b6"/>
          </svg>`
      }
];
const slider = document.getElementById("slider");
const title = document.getElementById("title");
const size = document.getElementById("size");
const drawing = document.getElementById("drawing");
function update(){
    const index = Number(slider.value);
    const item = scales[index];
    title.textContent = item.name;
    size.textContent = item.size;
    drawing.innerHTML = item.svg;
    const max = Number(slider.max);
    const percent = (index/max) * 100;
    slider.style.background = `linear-gradient(to right, #0088E8 ${percent}%, #DCE7F3 ${percent}% )`;
    drawing.classList.remove("pop-in");
    void drawing.offsetWidth;
    drawing.classList.add("pop-in");
}
slider.addEventListener("input",update);
update();