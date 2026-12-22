function drawIllustration(kind, variant = 1, height = 150) {
  const uid = `${kind}_${variant}_${height}`;
  const isAlt = variant === 2;

  const defs = `
    <defs>
      <radialGradient id="sh_${uid}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#16324f" stop-opacity="0.24"/>
        <stop offset="100%" stop-color="#16324f" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="cup_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="55%" stop-color="${isAlt ? '#bdd8f5' : '#e3effc'}"/>
        <stop offset="100%" stop-color="${isAlt ? '#6fa0d1' : '#96bce3'}"/>
      </linearGradient>
      <linearGradient id="coffee_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${isAlt ? '#486b91' : '#85583a'}"/>
        <stop offset="100%" stop-color="${isAlt ? '#233e5c' : '#3d2415'}"/>
      </linearGradient>
      <linearGradient id="matcha_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#c6eccd"/>
        <stop offset="65%" stop-color="${isAlt ? '#589664' : '#7ac288'}"/>
        <stop offset="100%" stop-color="#3b6e46"/>
      </linearGradient>
      <linearGradient id="pastry_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ffebd0"/>
        <stop offset="55%" stop-color="${isAlt ? '#df9e5e' : '#f2ba7e'}"/>
        <stop offset="100%" stop-color="#bd7439"/>
      </linearGradient>
      <linearGradient id="frost_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="${isAlt ? '#7fb2e3' : '#b7d8f7'}"/>
      </linearGradient>
      <linearGradient id="glass_${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
        <stop offset="50%" stop-color="#d5e9fb" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#84b6e6" stop-opacity="0.75"/>
      </linearGradient>
      <filter id="soft3d_${uid}" x="-18%" y="-18%" width="136%" height="136%">
        <feDropShadow dx="0" dy="6" stdDeviation="4.5" flood-color="#16324f" flood-opacity="0.16"/>
      </filter>
    </defs>
  `;

  const scenes = {
    latte: `
      <ellipse cx="160" cy="157" rx="78" ry="12" fill="url(#sh_${uid})"/>
      <ellipse cx="160" cy="149" rx="66" ry="12" fill="url(#cup_${uid})"/>
      <path d="M214 82 h19 c17 0 26 10 26 24 s-10 24 -26 24 h-19" fill="none" stroke="url(#cup_${uid})" stroke-width="15" stroke-linecap="round" filter="url(#soft3d_${uid})"/>
      <path d="M100 68 h120 v48 c0 28 -22 41 -60 41 s-60 -13 -60 -41z" fill="url(#cup_${uid})" filter="url(#soft3d_${uid})"/>
      <ellipse cx="160" cy="68" rx="60" ry="15" fill="#d3e6f7"/>
      <ellipse cx="160" cy="70" rx="51" ry="11" fill="url(#coffee_${uid})"/>
      <circle cx="144" cy="69" r="10" fill="#f4f9ff" opacity="0.92"/>
      <circle cx="160" cy="65" r="12" fill="#ffffff" opacity="0.96"/>
      <circle cx="176" cy="69" r="10" fill="#dcebfa" opacity="0.92"/>
      <ellipse cx="127" cy="108" rx="7.5" ry="24" fill="#ffffff" opacity="0.5"/>
      <path d="M134 45 c-9 -10 4 -18 -2 -28" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" opacity="0.85"/>
      <path d="M164 41 c-9 -10 4 -18 -2 -28" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" opacity="0.72"/>
    `,
    coldbrew: `
      <ellipse cx="160" cy="158" rx="60" ry="10" fill="url(#sh_${uid})"/>
      <path d="M115 46 h90 l-9 106 c-1 6 -6 10 -13 10 h-46 c-7 0 -12 -4 -13 -10z" fill="url(#glass_${uid})" filter="url(#soft3d_${uid})"/>
      <path d="M121 82 h78 l-7 68 c-1 4 -4 6 -8 6 h-48 c-4 0 -7 -2 -8 -6z" fill="${isAlt ? '#386594' : '#6c4932'}" opacity="0.88"/>
      <circle cx="136" cy="76" r="11" fill="#ffffff"/>
      <circle cx="154" cy="72" r="14" fill="#eef6fd"/>
      <circle cx="174" cy="74" r="12" fill="#dcebfa"/>
      <circle cx="190" cy="78" r="9" fill="#ffffff"/>
      <rect x="130" y="96" width="23" height="23" rx="6" transform="rotate(-12 141 107)" fill="#ffffff" opacity="0.78"/>
      <rect x="163" y="109" width="21" height="21" rx="6" transform="rotate(15 173 119)" fill="#ffffff" opacity="0.68"/>
      <path d="M179 22 l-19 124" fill="none" stroke="#3a78b5" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M179 22 l18 -6" fill="none" stroke="#285b8d" stroke-width="7.5" stroke-linecap="round"/>
      <rect x="127" y="90" width="8" height="46" rx="4" fill="#ffffff" opacity="0.48"/>
    `,
    matcha: `
      <ellipse cx="160" cy="158" rx="64" ry="10" fill="url(#sh_${uid})"/>
      <path d="M109 50 h102 l-12 104 c-1 5 -5 8 -10 8 h-58 c-5 0 -9 -3 -10 -8z" fill="url(#glass_${uid})" filter="url(#soft3d_${uid})"/>
      <path d="M115 84 h90 l-10 68 h-70z" fill="url(#matcha_${uid})"/>
      <circle cx="134" cy="79" r="11" fill="#ffffff"/>
      <circle cx="154" cy="75" r="14" fill="#eef6fd"/>
      <circle cx="176" cy="77" r="12" fill="#dcebfa"/>
      <circle cx="192" cy="81" r="9" fill="#ffffff"/>
      <circle cx="144" cy="115" r="6" fill="#e9f8ec" opacity="0.7"/>
      <circle cx="174" cy="129" r="7" fill="#e9f8ec" opacity="0.55"/>
      <path d="M173 24 l-15 116" fill="none" stroke="#3a78b5" stroke-width="7" stroke-linecap="round"/>
      <rect x="125" y="94" width="7.5" height="42" rx="3.75" fill="#ffffff" opacity="0.48"/>
    `,
    croissant: `
      <ellipse cx="160" cy="155" rx="82" ry="11" fill="url(#sh_${uid})"/>
      <path d="M68 124 C68 99, 91 87, 113 93 C120 72, 139 67, 154 81 C157 73, 163 73, 166 81 C181 67, 200 72, 207 93 C229 87, 252 99, 252 124 C248 143, 219 150, 195 142 C181 152, 168 152, 160 144 C152 152, 139 152, 125 142 C101 150, 72 143, 68 124 Z" fill="url(#pastry_${uid})" filter="url(#soft3d_${uid})"/>
      <path d="M113 93 C105 112, 108 129, 124 141" fill="none" stroke="#995826" stroke-width="4.2" stroke-linecap="round" opacity="0.58"/>
      <path d="M145 83 C140 108, 143 129, 154 144" fill="none" stroke="#995826" stroke-width="4.2" stroke-linecap="round" opacity="0.58"/>
      <path d="M175 83 C180 108, 177 129, 166 144" fill="none" stroke="#995826" stroke-width="4.2" stroke-linecap="round" opacity="0.58"/>
      <path d="M207 93 C215 112, 212 129, 196 141" fill="none" stroke="#995826" stroke-width="4.2" stroke-linecap="round" opacity="0.58"/>
      <ellipse cx="160" cy="95" rx="36" ry="7.5" fill="#fff7ea" opacity="0.65"/>
      <circle cx="128" cy="108" r="2.5" fill="#fff8ee" opacity="0.8"/>
      <circle cx="192" cy="106" r="2.5" fill="#fff8ee" opacity="0.8"/>
    `,
    cake: `
      <ellipse cx="160" cy="157" rx="86" ry="12" fill="url(#sh_${uid})"/>
      <ellipse cx="160" cy="150" rx="76" ry="10.5" fill="url(#cup_${uid})"/>
      <path d="M88 142 L158 62 L232 108 L232 142 Z" fill="url(#pastry_${uid})" filter="url(#soft3d_${uid})"/>
      <path d="M90 125 L230 125 L230 135 L90 135 Z" fill="url(#frost_${uid})" opacity="0.94"/>
      <path d="M92 115 L158 62 L230 108 L230 120 L158 83 L92 124 Z" fill="url(#frost_${uid})"/>
      <path d="M110 106 Q120 125 130 104 Q140 126 150 99 Q158 119 166 91" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/>
      <rect x="122" y="88" width="8" height="3.5" rx="1.75" transform="rotate(-22 126 90)" fill="#e05a6d"/>
      <rect x="148" y="80" width="8" height="3.5" rx="1.75" transform="rotate(18 152 82)" fill="#5f9c6b"/>
      <rect x="174" y="92" width="8" height="3.5" rx="1.75" transform="rotate(-15 178 94)" fill="#f2b84b"/>
      <rect x="196" y="103" width="8" height="3.5" rx="1.75" transform="rotate(25 200 105)" fill="#3a78b5"/>
      <circle cx="159" cy="57" r="11.5" fill="#e05a6d"/>
      <circle cx="155" cy="53" r="3.5" fill="#ffffff" opacity="0.75"/>
      <path d="M159 46 Q170 33 182 39" fill="none" stroke="#5f9c6b" stroke-width="4.5" stroke-linecap="round"/>
    `
  };

  const content = scenes[kind] || scenes.latte;
  return `<svg viewBox="0 0 320 175" width="100%" height="${height}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}${content}</svg>`;
}