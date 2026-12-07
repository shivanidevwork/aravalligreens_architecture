const fs = require('fs');
const path = require('path');

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function createArchitecturalSVG(width, height, title, subtitle = '', variant = 0) {
  const palettes = [
    { bg: '#faf7f2', surface: '#efe7d9', accent: '#be5a3c', line: '#c2ae8a', dark: '#292524' },
    { bg: '#f7f4ee', surface: '#e7e0d3', accent: '#9d4631', line: '#a8926f', dark: '#1c1917' },
    { bg: '#fbfaf7', surface: '#ebe4d8', accent: '#d17251', line: '#b8a68a', dark: '#292524' },
    { bg: '#f5f2eb', surface: '#e4d8c2', accent: '#887457', line: '#a8926f', dark: '#1c1917' }
  ];
  const p = palettes[variant % palettes.length];
  const minDim = Math.min(width, height);
  const titleSize = Math.max(14, Math.round(minDim * 0.042));
  const subSize = Math.max(10, Math.round(minDim * 0.024));
  const tagSize = Math.max(9, Math.round(minDim * 0.018));

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky-${variant}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${p.bg}"/>
      <stop offset="100%" stop-color="${p.surface}"/>
    </linearGradient>
    <pattern id="grid-${variant}" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${p.line}" stroke-width="0.6" opacity="0.35"/>
    </pattern>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#sky-${variant})"/>
  <rect width="${width}" height="${height}" fill="url(#grid-${variant})"/>
  <circle cx="${width * 0.82}" cy="${height * 0.22}" r="${minDim * 0.14}" fill="${p.accent}" opacity="0.14"/>
  <path d="M 0 ${height * 0.72} Q ${width * 0.28} ${height * 0.58}, ${width * 0.55} ${height * 0.68} T ${width} ${height * 0.62} L ${width} ${height} L 0 ${height} Z" fill="${p.surface}" opacity="0.85"/>
  <g stroke="${p.dark}" stroke-width="1.5" opacity="0.85">
    <rect x="${width * 0.16}" y="${height * 0.34}" width="${width * 0.42}" height="${height * 0.36}" fill="#ffffff" fill-opacity="0.72"/>
    <rect x="${width * 0.44}" y="${height * 0.24}" width="${width * 0.36}" height="${height * 0.46}" fill="${p.bg}" fill-opacity="0.88"/>
    <rect x="${width * 0.24}" y="${height * 0.44}" width="${width * 0.28}" height="${height * 0.26}" fill="${p.accent}" fill-opacity="0.18"/>
    <line x1="${width * 0.1}" y1="${height * 0.7}" x2="${width * 0.9}" y2="${height * 0.7}" stroke="${p.dark}" stroke-width="2"/>
    <line x1="${width * 0.44}" y1="${height * 0.34}" x2="${width * 0.8}" y2="${height * 0.34}" stroke="${p.accent}" stroke-width="2"/>
    <line x1="${width * 0.52}" y1="${height * 0.24}" x2="${width * 0.52}" y2="${height * 0.7}" stroke="${p.line}" stroke-width="1"/>
    <line x1="${width * 0.64}" y1="${height * 0.24}" x2="${width * 0.64}" y2="${height * 0.7}" stroke="${p.line}" stroke-width="1"/>
  </g>
  <rect x="${width * 0.05}" y="${height * 0.77}" width="${width * 0.9}" height="${height * 0.17}" rx="8" fill="#ffffff" fill-opacity="0.88"/>
  <text x="${width * 0.08}" y="${height * 0.845}" font-family="Georgia, serif" font-size="${titleSize}" fill="${p.dark}" font-weight="600">${escapeXml(title)}</text>
  ${subtitle ? `<text x="${width * 0.08}" y="${height * 0.9}" font-family="system-ui, sans-serif" font-size="${subSize}" fill="#57534e">${escapeXml(subtitle)}</text>` : ''}
  <text x="${width * 0.92}" y="${height * 0.87}" text-anchor="end" font-family="system-ui, sans-serif" font-size="${tagSize}" fill="${p.accent}" font-weight="600" letter-spacing="1.5">ARAVALLI GREENS</text>
</svg>`;
}

function createMaterialSVG(title, bgHex, accentHex) {
  return `<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="400" fill="${bgHex}"/>
  <g opacity="0.32" stroke="${accentHex}" stroke-width="1.2">
    <line x1="0" y1="60" x2="400" y2="60"/>
    <line x1="0" y1="140" x2="400" y2="140"/>
    <line x1="0" y1="220" x2="400" y2="220"/>
    <line x1="0" y1="300" x2="400" y2="300"/>
    <line x1="100" y1="0" x2="100" y2="400"/>
    <line x1="220" y1="0" x2="220" y2="400"/>
    <line x1="320" y1="0" x2="320" y2="400"/>
  </g>
  <rect x="28" y="28" width="344" height="344" fill="none" stroke="${accentHex}" stroke-width="1.5" opacity="0.5"/>
  <rect x="28" y="304" width="344" height="68" fill="#ffffff" fill-opacity="0.88"/>
  <text x="48" y="336" font-family="Georgia, serif" font-size="18" fill="#1c1917" font-weight="600">${escapeXml(title)}</text>
  <text x="48" y="358" font-family="system-ui, sans-serif" font-size="12" fill="#78716c">Material Specification</text>
</svg>`;
}

function createTeamSVG(name, initials) {
  return `<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="teamBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f7f3ec"/>
      <stop offset="100%" stop-color="#e4d8c2"/>
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="url(#teamBg)"/>
  <circle cx="200" cy="170" r="76" fill="#292524" opacity="0.9"/>
  <text x="200" y="182" text-anchor="middle" font-family="Georgia, serif" font-size="44" fill="#fafaf9" font-weight="600">${escapeXml(initials)}</text>
  <text x="200" y="305" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#1c1917" font-weight="600">${escapeXml(name)}</text>
  <text x="200" y="335" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" fill="#be5a3c" letter-spacing="1.5">ARAVALLI GREENS STUDIO</text>
</svg>`;
}

const publicDir = path.join(__dirname, 'public');

const projects = [
  { dir: 'aravalli-greens-residence', name: 'Aravalli Greens Residence', location: 'Vasant Vihar, New Delhi' },
  { dir: 'hauz-khas-courtyard-house', name: 'Hauz Khas Courtyard House', location: 'Hauz Khas, New Delhi' },
  { dir: 'golf-course-road-penthouse', name: 'Golf Course Road Penthouse', location: 'Golf Course Road, Gurugram' },
  { dir: 'defence-colony-residence', name: 'Defence Colony Residence', location: 'Defence Colony, New Delhi' },
  { dir: 'greater-kailash-villa', name: 'Greater Kailash Villa', location: 'Greater Kailash II, New Delhi' },
  { dir: 'saket-mixed-use-development', name: 'Saket Mixed-Use Development', location: 'Saket, New Delhi' },
  { dir: 'lodhi-estate-restoration', name: 'Lodhi Estate Heritage Restoration', location: 'Lodhi Estate, New Delhi' },
  { dir: 'noida-sector-150-township', name: 'Noida Sector 150 Township', location: 'Sector 150, Noida' }
];

projects.forEach((p, idx) => {
  const projectDir = path.join(publicDir, 'projects', p.dir);
  if (!fs.existsSync(projectDir)) fs.mkdirSync(projectDir, { recursive: true });

  fs.writeFileSync(path.join(projectDir, 'hero.svg'), createArchitecturalSVG(1200, 800, p.name, p.location, idx));
  fs.writeFileSync(path.join(projectDir, 'thumb.svg'), createArchitecturalSVG(600, 450, p.name, p.location, idx));
  fs.writeFileSync(path.join(projectDir, 'og-image.svg'), createArchitecturalSVG(1200, 630, p.name, p.location, idx));
  for (let i = 1; i <= 6; i++) {
    fs.writeFileSync(
      path.join(projectDir, `gallery-${i}.svg`),
      createArchitecturalSVG(1200, 800, `${p.name} — View 0${i}`, p.location, idx + i)
    );
  }
});

const galleryItems = [
  { cat: 'architecture', name: 'aravalli-greens-exterior', title: 'Aravalli Greens — Sandstone Facade', location: 'Vasant Vihar, New Delhi' },
  { cat: 'architecture', name: 'hauz-khas-courtyard', title: 'Hauz Khas — Central Courtyard', location: 'Hauz Khas, New Delhi' },
  { cat: 'architecture', name: 'defence-colony-garden', title: 'Defence Colony — Garden Elevation', location: 'Defence Colony, New Delhi' },
  { cat: 'architecture', name: 'gk-villa-pool', title: 'Greater Kailash — Pool Pavilion', location: 'Greater Kailash II, New Delhi' },
  { cat: 'architecture', name: 'aravalli-rooftop', title: 'Aravalli Greens — Rooftop Observatory', location: 'Vasant Vihar, New Delhi' },
  { cat: 'architecture', name: 'saket-facade', title: 'Saket Mixed-Use — Louvered Tower', location: 'Saket, New Delhi' },
  { cat: 'interiors', name: 'gcr-penthouse-living', title: 'Golf Course Road — Living Pavilion', location: 'Golf Course Road, Gurugram' },
  { cat: 'interiors', name: 'lodhi-library', title: 'Lodhi Estate — Teak Library', location: 'Lodhi Estate, New Delhi' },
  { cat: 'interiors', name: 'aravalli-master', title: 'Aravalli Greens — Master Suite Terrace', location: 'Vasant Vihar, New Delhi' },
  { cat: 'interiors', name: 'gcr-kitchen', title: 'Golf Course Road — Marble Kitchen', location: 'Golf Course Road, Gurugram' },
  { cat: 'interiors', name: 'dc-family-room', title: 'Defence Colony — Double-Height Room', location: 'Defence Colony, New Delhi' },
  { cat: 'interiors', name: 'lodhi-dining', title: 'Lodhi Estate — Lime Plaster Dining', location: 'Lodhi Estate, New Delhi' },
  { cat: 'real-estate', name: 'saket-masterplan', title: 'Saket Mixed-Use — Aerial Masterplan', location: 'Saket, New Delhi' },
  { cat: 'real-estate', name: 'noida-park', title: 'Noida Sector 150 — Linear Green Spine', location: 'Sector 150, Noida' },
  { cat: 'real-estate', name: 'saket-skygarden', title: 'Saket Mixed-Use — Sky Garden Deck', location: 'Saket, New Delhi' },
  { cat: 'real-estate', name: 'noida-clubhouse', title: 'Noida Sector 150 — Net-Zero Clubhouse', location: 'Sector 150, Noida' },
  { cat: 'real-estate', name: 'saket-transit', title: 'Saket Mixed-Use — Transit Plaza', location: 'Saket, New Delhi' },
  { cat: 'real-estate', name: 'noida-layout', title: 'Noida Sector 150 — Plotted Masterplan', location: 'Sector 150, Noida' }
];

galleryItems.forEach((item, idx) => {
  const catDir = path.join(publicDir, 'gallery', item.cat);
  if (!fs.existsSync(catDir)) fs.mkdirSync(catDir, { recursive: true });

  fs.writeFileSync(path.join(catDir, `${item.name}.svg`), createArchitecturalSVG(1200, 900, item.title, item.location, idx));
  fs.writeFileSync(path.join(catDir, `${item.name}-thumb.svg`), createArchitecturalSVG(600, 450, item.title, item.location, idx));
});

const teamDir = path.join(publicDir, 'team');
if (!fs.existsSync(teamDir)) fs.mkdirSync(teamDir, { recursive: true });
[
  { file: 'rajesh-mehta', name: 'Ar. Rajesh Mehta', initials: 'RM' },
  { file: 'priya-sharma', name: 'Ar. Priya Sharma', initials: 'PS' },
  { file: 'vikram-singh', name: 'Ar. Vikram Singh', initials: 'VS' }
].forEach((member) => {
  fs.writeFileSync(path.join(teamDir, `${member.file}.svg`), createTeamSVG(member.name, member.initials));
});

const materialsDir = path.join(publicDir, 'materials');
if (!fs.existsSync(materialsDir)) fs.mkdirSync(materialsDir, { recursive: true });
[
  { file: 'dholpur-sandstone', title: 'Dholpur Sandstone', bg: '#efe2cf', accent: '#9d4631' },
  { file: 'exposed-concrete', title: 'Exposed Concrete', bg: '#e5e3df', accent: '#57534e' },
  { file: 'teak-wood', title: 'Teak Wood', bg: '#e8d5bd', accent: '#7f3a2d' },
  { file: 'italian-marble', title: 'Italian Marble', bg: '#f6f5f2', accent: '#a8a29e' },
  { file: 'terrazzo', title: 'Terrazzo', bg: '#ece7df', accent: '#887457' },
  { file: 'low-e-glazing', title: 'Low-E Glazing', bg: '#e6eff0', accent: '#44403c' }
].forEach((mat) => {
  fs.writeFileSync(path.join(materialsDir, `${mat.file}.svg`), createMaterialSVG(mat.title, mat.bg, mat.accent));
});

const ogImages = [
  'og-default', 'og-home', 'og-about', 'og-projects', 'og-gallery',
  'og-career', 'og-contact', 'og-privacy', 'og-terms'
];
ogImages.forEach((name, idx) => {
  const label = name === 'og-default' || name === 'og-home'
    ? 'Aravalli Greens Residence'
    : name.replace('og-', '').replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
  fs.writeFileSync(
    path.join(publicDir, `${name}.svg`),
    createArchitecturalSVG(1200, 630, label, 'Plot 18, Hauz Khas Enclave, New Delhi', idx)
  );
});

const gridSvg = `<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
  <path d="M60 0H0V60h60V0z" fill="none" stroke="#d6d3d1" stroke-width="0.5"/>
</svg>`;
fs.writeFileSync(path.join(publicDir, 'grid.svg'), gridSvg);

console.log('All architectural SVGs generated successfully!');
