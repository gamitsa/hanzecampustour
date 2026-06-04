// ============================================
// BUILDINGS DATA
// ============================================
const buildings = {
  vanOlstBorg: {
    name: "Van OlstBorg",
    code: "ZP07",
    description: "The business hub of Hanze.",
    descriptionFull: "The business hub of Hanze. A modern space for international students and future professionals, housing lecture halls, collaborative workspaces and a vibrant student community across multiple floors.",
    location: "Zernike Campus",
    tags: ["Int. Business", "Finance & Control", "Marketing Management", "Facility Management"],
    facilities: ["📚 Library", "🏛️ Atrium", "📖 Study Spots", "🛋️ Chill Area"],
    mapFile: "maps/van_olstborg.svg",
    images: ["images/olstborg-1.jpg", "images/olstborg-2.jpg"],
    videos: [],
    hotspots: [
      { id: "library",  label: "Library",    code: "Floor 1",      x: 42, y: 38, description: "A quiet space for focused study.", descriptionFull: "A quiet space for focused study and research, stocked with academic resources, private booths and group study tables.", tags: ["Study", "Books", "Quiet zone"], images: ["images/olstborg-1.jpg"], videos: [] },
      { id: "atrium",   label: "Atrium",     code: "Ground floor", x: 55, y: 52, description: "The central heart of the building.", descriptionFull: "The central heart of the building, great for meeting people, grabbing a coffee and soaking in the busy campus atmosphere.", tags: ["Social", "Central", "Meeting point"], images: ["images/olstborg-2.jpg"], videos: [] },
      { id: "chill",    label: "Chill Spot", code: "Floor 2",      x: 38, y: 65, description: "Relax between classes.", descriptionFull: "Relax between classes in a comfortable lounge area with soft seating, natural light and a calm atmosphere away from lecture halls.", tags: ["Lounge", "Relaxing", "Informal"], images: ["images/olstborg-1.jpg"], videos: [] },
    ]
  },
  vanDoorenVeste: {
    name: "Van DoorenVeste",
    code: "ZP11",
    description: "The tech powerhouse of Hanze.",
    descriptionFull: "The tech powerhouse of Hanze. A vibrant hub designed for physical and digital engineers, housing state-of-the-art labs, creative studios and collaborative workspaces across multiple floors.",
    location: "Zernike Campus",
    tags: ["CMGT", "Technology", "Int. Communication", "Engineering"],
    facilities: ["⚗️ Space Lab", "🔧 Makerspace", "🏭 Engineering Labs", "☕ Cafeteria"],
    mapFile: "maps/van_doorenveste.svg",
    images: ["images/doorenveste-1.jpg", "images/doorenveste-2.jpg"],
    videos: [],
    hotspots: [
      {
        id: "makerspace",
        label: "Makerspace",
        code: "Floor 1",
        x: 30, y: 42,
        description: "Hands-on space with tools and 3D printers.",
        descriptionFull: "Hands-on space equipped with professional tools, 3D printers, laser cutters and workbenches. Open to all students who want to build, prototype and create physical projects.",
        tags: ["Making", "3D printing", "Hands-on"],
        images: [],
        videos: ["videos/makerspace-1.mp4", "videos/makerspace-2.mp4", "videos/makerspace-3.mp4", "videos/makerspace-4.mp4"]
      },
      {
        id: "spacelab",
        label: "Space Lab",
        code: "Floor 2",
        x: 58, y: 36,
        description: "...",
        descriptionFull: "...",
        tags: ["Lab", "Technology", "Engineering"],
        media: [
          { type: 'video', src: 'videos/spacelab-1.mp4' },
          { type: 'image', src: 'images/spacelab-1.jpg' },
        ]
      },
      {
        id: "engineeringlab",
        label: "Engineering Labs",
        code: "Floor 1",
        x: 62, y: 60,
        description: "State-of-the-art labs for engineering students.",
        descriptionFull: "State-of-the-art labs for mechanical and electrical engineering students. Fully equipped with industry-standard machinery, testing rigs and simulation software.",
        tags: ["Engineering", "Lab", "Mechanical", "Electrical"],
        images: [],
        videos: ["videos/engineering-1.mp4", "videos/engineering-2.mp4", "videos/engineering-3.mp4"]
      },
    ]
  },
  willem: {
    name: "Willem-Alexander Sports Centre",
    code: "",
    description: "The sports heart of Zernike Campus.",
    descriptionFull: "The sports heart of Zernike Campus. Facilities for every kind of athlete and sports student, including a main sports hall, fully equipped gym and swimming pool.",
    location: "Zernike Campus",
    tags: ["Sport Studies"],
    facilities: ["🏀 Sports Hall", "🏋️ Gym", "🏊 Swimming Pool"],
    mapFile: "maps/sports_centre.svg",
    images: ["images/sports-1.jpg", "images/sports-2.jpg", "images/sports-3.jpg"],
    videos: [],
    hotspots: [
      { id: "sportshall",   label: "Sports Hall",   code: "Ground floor", x: 50, y: 38, description: "Main hall for team sports.", descriptionFull: "Main hall for team sports and training sessions. Used for basketball, volleyball, badminton and large-scale fitness classes.", tags: ["Sports", "Training", "Team"], images: ["images/sports-1.jpg"], videos: [] },
      { id: "gym",          label: "Gym",           code: "Ground floor", x: 35, y: 58, description: "Fully equipped fitness gym.", descriptionFull: "Fully equipped fitness gym open to all students, with free weights, cardio machines, resistance equipment and personal training options.", tags: ["Fitness", "Gym", "Weights"], images: ["images/sports-2.jpg"], videos: [] },
      { id: "swimmingpool", label: "Swimming Pool", code: "Ground floor", x: 62, y: 55, description: "Pool for swimming and water sports.", descriptionFull: "Olympic-size pool for swimming training, water sports and competitive events. Open for recreational swimming during off-peak hours.", tags: ["Swimming", "Water sports"], images: ["images/sports-3.jpg"], videos: [] },
    ]
  },
  wiebenga: {
    name: "Wiebenga Complex",
    code: "",
    description: "Home to Physiotherapy students.",
    descriptionFull: "Home to Physiotherapy students, with modern clinic spaces, practice rooms and study facilities designed around the needs of health care professionals in training.",
    location: "City",
    tags: ["Physiotherapy"],
    facilities: ["🏥 Practice Rooms", "📖 Study Rooms"],
    mapFile: "maps/wiebenga.svg",
    images: ["images/wiebenga-1.jpg", "images/wiebenga-2.jpg"],
    videos: [],
    hotspots: [
      { id: "clinic",    label: "Clinic",     code: "Ground floor", x: 45, y: 40, description: "Practice clinic for physiotherapy students.", descriptionFull: "Practice clinic where physiotherapy students treat real patients under supervision, developing clinical skills in a professional environment.", tags: ["Clinic", "Practice", "Health"], images: ["images/wiebenga-1.jpg"], videos: [] },
      { id: "studyroom", label: "Study Room", code: "Floor 1",      x: 60, y: 60, description: "Quiet rooms for study.", descriptionFull: "Quiet rooms for individual and group study, equipped with whiteboards, reference materials and comfortable seating for long study sessions.", tags: ["Study", "Quiet", "Group work"], images: ["images/wiebenga-2.jpg"], videos: [] },
    ]
  },
  minerva: {
    name: "Minerva Art Academy",
    code: "",
    description: "A creative sanctuary in the city.",
    descriptionFull: "A creative sanctuary in the heart of the city for artists, designers and illustrators. Minerva offers open studios, gallery spaces and a vibrant creative community.",
    location: "City",
    tags: ["Fine Art", "Design", "Photography", "Illustration"],
    facilities: ["🔬 Labs", "🎨 Art Studio"],
    mapFile: "maps/minerva.svg",
    images: ["images/minerva-1.jpg", "images/minerva-2.jpg", "images/minerva-3.jpg", "images/minerva-4.jpg", "images/minerva-5.jpg", "images/minerva-6.jpg"],
    videos: [],
    hotspots: [
      { id: "studio",  label: "Art Studio", code: "Floor 1",      x: 40, y: 45, description: "Open studio for painting and sculpture.", descriptionFull: "Open studio space for painting, drawing and sculpture. Students have 24/7 access during term time, with a wide range of materials and large format workspaces.", tags: ["Studio", "Art", "Creative"], images: ["images/minerva-1.jpg", "images/minerva-2.jpg"], videos: [] },
      { id: "gallery", label: "Gallery",    code: "Ground floor", x: 60, y: 35, description: "Exhibition space for student work.", descriptionFull: "Exhibition space showcasing student and alumni work. Hosts regular openings, degree shows and collaborative projects with the wider Groningen art scene.", tags: ["Exhibition", "Gallery", "Showcase"], images: ["images/minerva-3.jpg", "images/minerva-4.jpg"], videos: [] },
    ]
  },
  claus: {
    name: "Prince Claus Conservatoire",
    code: "",
    description: "A world-class music school.",
    descriptionFull: "A world-class music school, home to classical, jazz and pop musicians. Features a concert hall, soundproofed practice rooms and recording studios.",
    location: "City",
    tags: ["Classical Music", "Jazz", "Music Education", "Pop & Rock"],
    facilities: ["🎹 Practice Rooms", "🎼 Concert Hall", "🎤 Recording Studio"],
    mapFile: "maps/conservatoire.svg",
    images: ["images/pcc-1.jpg"],
    videos: [],
    hotspots: [
      { id: "concerthall",  label: "Concert Hall",   code: "Ground floor", x: 50, y: 35, description: "Main hall for concerts and recitals.", descriptionFull: "Main performance hall for concerts, recitals and student showcases. Professionally acoustically designed with seating for a large audience.", tags: ["Performance", "Concert", "Music"], images: [], videos: [] },
      { id: "practiceroom", label: "Practice Rooms", code: "Floor 1",      x: 40, y: 60, description: "Soundproofed rooms for practice.", descriptionFull: "Soundproofed rooms for individual instrument practice, available to book by the hour. Equipped with upright pianos and music stands.", tags: ["Practice", "Soundproof", "Instrument"], images: [], videos: [] },
    ]
  }
};

// ============================================
// QUESTIONS
// ============================================
const questions = [
  {
    question: "Which field interests you the most?",
    hint: "Pick up to 2",
    type: "checkbox",
    max: 2,
    options: [
      { emoji: "🧑‍💻", label: "Science and Engineering",     buildings: ["vanDoorenVeste"] },
      { emoji: "🗣️",  label: "Language and Communication",  buildings: ["vanDoorenVeste", "vanOlstBorg"] },
      { emoji: "🤸",  label: "Health and Sports",           buildings: ["willem", "wiebenga"] },
      { emoji: "🧑‍🎨", label: "Arts and Culture",           buildings: ["minerva", "claus"] },
      { emoji: "💼",  label: "Business and Economics",      buildings: ["vanOlstBorg"] },
      { emoji: "🌍",  label: "Behaviour and Society",       buildings: ["vanOlstBorg", "vanDoorenVeste"] },
    ]
  },
  {
    question: "How do you do your best work?",
    hint: "Pick up to 2",
    type: "checkbox",
    max: 2,
    options: [
      { emoji: "🧑🏻‍💻", label: "Creating digital experiences", subtitle: "Coding, designing",                         buildings: ["vanDoorenVeste"] },
      { emoji: "🥼",   label: "In a lab or workshop",          subtitle: "Hands-on, experimenting, building things", buildings: ["vanDoorenVeste"] },
      { emoji: "🎙️",  label: "In a studio or on stage",       subtitle: "Performing, creating, expressing ideas",   buildings: ["minerva", "claus"] },
      { emoji: "🫂",   label: "Supporting others",             subtitle: "Health, wellbeing, helping people improve",buildings: ["wiebenga", "willem"] },
      { emoji: "🏋️‍♂️", label: "In an active environment",     subtitle: "Movement, coaching, practical learning",   buildings: ["willem"] },
      { emoji: "🤝",   label: "With other people",             subtitle: "Collaborating, communicating, leading",    buildings: ["vanOlstBorg", "vanDoorenVeste"] },
    ]
  },
  {
    question: "What kind of future excites you most?",
    type: "radio",
    options: [
      { emoji: "💼",    label: "Starting my own business",           buildings: ["vanOlstBorg"] },
      { emoji: "🎨",    label: "Performing or expressing creativity", buildings: ["minerva", "claus"] },
      { emoji: "🧑‍🤝‍🧑", label: "Helping people directly",           buildings: ["wiebenga", "willem"] },
      { emoji: "🧑🏻‍💻", label: "Building new technology",            buildings: ["vanDoorenVeste"] },
      { emoji: "🌎",    label: "Working internationally",             buildings: ["vanOlstBorg", "vanDoorenVeste"] },
    ]
  },
];

// ============================================
// EXPLORE CAMPUS
// ============================================
const buildingList = [
  { key: "vanDoorenVeste", campus: "Zernike Campus" },
  { key: "vanOlstBorg",    campus: "Zernike Campus" },
  { key: "willem",         campus: "Zernike Campus" },
  { key: "wiebenga",       campus: "City" },
  { key: "minerva",        campus: "City" },
  { key: "claus",          campus: "City" },
];

function openExplore() {
  goTo('screen-explore');
  filterBuildings('Zernike Campus');
}

function filterBuildings(campus) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.trim() === campus);
  });
  const filtered = buildingList.filter(b => b.campus === campus);
  const container = document.getElementById('explore-list');
  container.innerHTML = filtered.map(({ key }) => {
    const b = buildings[key];
    const preview = b.images && b.images.length > 0
      ? `<img class="result-image" src="${b.images[0]}" />`
      : `<div class="result-image"></div>`;
    return `
      <div class="result-card" onclick="openBuildingSheet('${key}')">
        ${preview}
        <div class="result-text">
          <span class="result-name">${b.name}</span>
          <span class="result-location">${b.location}</span>
        </div>
      </div>`;
  }).join('');
}

// ============================================
// QUIZ LOGIC
// ============================================
let currentIndex = 0;
let answers = [];

function startQuiz() {
  currentIndex = 0;
  answers = new Array(questions.length).fill(null).map(() => []);
  renderQuestion();
  goTo('screen-quiz');
}

function goTo(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function renderQuestion() {
  const q = questions[currentIndex];

  const bar = document.querySelector('.progress-bar-row');
  bar.innerHTML = questions.map((_, i) => {
    let cls = 'progress-segment';
    if (i < currentIndex) cls += ' done';
    else if (i === currentIndex) cls += ' active';
    return `<div class="${cls}"></div>`;
  }).join('');

  document.querySelector('.quiz-question').textContent = q.question;
  document.querySelector('.quiz-hint').textContent = q.hint || '';

  const list = document.querySelector('.options-list');
  list.innerHTML = q.options.map((opt, i) => {
    const isSelected = answers[currentIndex].includes(i);
    const indicator = q.type === 'radio'
      ? `<div class="option-radio"></div>`
      : `<div class="option-checkbox">${isSelected ? '✓' : ''}</div>`;
    return `
      <div class="option-card ${isSelected ? 'selected' : ''}" onclick="selectOption(${i})">
        <div class="option-left">
          <span class="option-emoji">${opt.emoji}</span>
          <div class="option-text">
            <span class="option-label">${opt.label}</span>
            ${opt.subtitle ? `<span class="option-subtitle">${opt.subtitle}</span>` : ''}
          </div>
        </div>
        ${indicator}
      </div>`;
  }).join('');
}

function selectOption(index) {
  const q = questions[currentIndex];
  const selected = answers[currentIndex];
  if (q.type === 'radio') {
    answers[currentIndex] = [index];
  } else {
    const pos = selected.indexOf(index);
    if (pos === -1) {
      if (q.max && selected.length >= q.max) return;
      selected.push(index);
    } else {
      selected.splice(pos, 1);
    }
  }
  renderQuestion();
}

function nextQuestion() {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    const results = calculateResults();
    showResults(results);
  }
}

function calculateResults() {
  const scores = {};
  Object.keys(buildings).forEach(key => scores[key] = 0);
  questions.forEach((q, qIndex) => {
    answers[qIndex].forEach(optIndex => {
      const opt = q.options[optIndex];
      opt.buildings.forEach(b => { scores[b] = (scores[b] || 0) + 1; });
    });
  });
  return Object.entries(scores)
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([key, score]) => ({ ...buildings[key], key, score }));
}

function showResults(results) {
  goTo('screen-results');
  const container = document.getElementById('results-list');
  container.innerHTML = results.map((b, index) => {
    const preview = b.images && b.images.length > 0
      ? `<img class="result-image" src="${b.images[0]}" />`
      : `<div class="result-image"></div>`;
    return `
      <div class="result-card" onclick="openBuildingSheet('${b.key}')">
        ${preview}
        <div class="result-text">
          <span class="result-name">${b.name}</span>
          <span class="result-location">${b.location}</span>
        </div>
        <span class="result-badge ${index === 0 ? 'badge-top' : 'badge-match'}">
          ${index === 0 ? 'Top pick' : 'Match'}
        </span>
      </div>`;
  }).join('');
}

// ============================================
// GALLERY
// ============================================
function buildGallery(containerId, images, videos, mediaOverride) {
  const container = document.getElementById(containerId);

  const media = mediaOverride || [
    ...(images || []).map(src => ({ type: 'image', src })),
    ...(videos || []).map(src => ({ type: 'video', src })),
  ];

  const count = media.length;

  if (count === 0) {
    container.innerHTML = `
      <div class="gallery-track">
        <div class="gallery-slide"></div>
      </div>`;
    return;
  }

  container.innerHTML = `
    <div class="gallery-track" id="${containerId}-track">
      ${media.map(m => m.type === 'image'
        ? `<img class="gallery-slide" src="${m.src}" />`
        : `<video class="gallery-slide" src="${m.src}" autoplay loop muted playsinline style="pointer-events:none;"></video>`
      ).join('')}
    </div>
    ${count > 1 ? `
    <div class="gallery-dots" id="${containerId}-dots">
      ${media.map((_, i) =>
        `<div class="gallery-dot ${i === 0 ? 'active' : ''}"></div>`
      ).join('')}
    </div>` : ''}
  `;

  if (count <= 1) return;

  const track = document.getElementById(`${containerId}-track`);
  const dots = document.querySelectorAll(`#${containerId}-dots .gallery-dot`);

  track.addEventListener('scroll', () => {
    const index = Math.round(track.scrollLeft / track.offsetWidth);
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
    const vids = track.querySelectorAll('video');
    vids.forEach((v, i) => { if (i === index) v.play(); });
  });
}

// ============================================
// BUILDING BOTTOM SHEET
// ============================================
let buildingExpanded = false;

function openBuildingSheet(key) {
  const b = buildings[key];

  document.getElementById('building-name').textContent = b.name;
  document.getElementById('building-code').textContent = b.code || '';
  document.getElementById('building-description').textContent = b.description;
  document.getElementById('building-tags').innerHTML = b.tags
    .map(tag => `<span class="programme-tag">${tag}</span>`).join('');
  buildGallery('building-gallery', b.images || [], b.videos || []);
  document.getElementById('building-facilities').style.display = 'none';

  document.getElementById('building-explore-btn').onclick = () => {
    closeBuildingSheet();
    openMap(key);
  };

  buildingExpanded = false;
  const buildingSheet = document.getElementById('building-sheet');
  buildingSheet.classList.remove('expanded');
  buildingSheet.dataset.key = key;
  document.getElementById('building-expand-icon').textContent = '⤢';

  const overlay = document.getElementById('building-overlay');
  overlay.classList.add('open');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => buildingSheet.classList.add('visible'));
  });
}

function closeBuildingSheet(event) {
  if (event && event.target !== document.getElementById('building-overlay')) return;
  const buildingSheet = document.getElementById('building-sheet');
  buildingSheet.classList.remove('visible');
  setTimeout(() => {
    document.getElementById('building-overlay').classList.remove('open');
    buildingSheet.classList.remove('expanded');
    buildingExpanded = false;
  }, 350);
}

function toggleBuildingExpand() {
  buildingExpanded = !buildingExpanded;
  const buildingSheet = document.getElementById('building-sheet');
  const buildingIcon = document.getElementById('building-expand-icon');
  const key = buildingSheet.dataset.key;
  const b = buildings[key];

  buildingSheet.classList.toggle('expanded', buildingExpanded);
  buildingIcon.textContent = buildingExpanded ? '⤡' : '⤢';

  buildingSheet.querySelectorAll('.gallery-slide').forEach(el => {
    el.style.height = buildingExpanded ? '280px' : '160px';
  });

  document.getElementById('building-description').textContent = buildingExpanded
    ? (b.descriptionFull || b.description)
    : b.description;

  const facilitiesEl = document.getElementById('building-facilities');
  const facilitiesList = document.getElementById('building-facilities-list');

  if (buildingExpanded && b.facilities && b.facilities.length > 0) {
    facilitiesList.innerHTML = b.facilities
      .map(f => `<span class="facility-tag">${f}</span>`).join('');
    facilitiesEl.style.display = 'flex';
  } else {
    facilitiesEl.style.display = 'none';
  }
}

// ============================================
// MAP SCREEN
// ============================================
let mapX = 0;
let mapY = 0;
let mapScale = 1;
let lastScreen = 'screen-results';

function openMap(key) {
  const b = buildings[key];
  lastScreen = document.querySelector('.screen.active')?.id || 'screen-results';

  document.getElementById('map-title').textContent = b.name;
  document.getElementById('map-bg').src = b.mapFile;

  mapX = 0;
  mapY = 0;
  mapScale = 1;
  updateMapTransform();

  const layer = document.getElementById('hotspot-layer');
  layer.innerHTML = b.hotspots.map(h => `
    <div class="hotspot-pin" style="left:${h.x}%; top:${h.y}%;"
         onclick="openHotspotSheet('${key}','${h.id}')">
      <div class="hotspot-pulse"></div>
      <div class="hotspot-label">${h.label}</div>
    </div>
  `).join('');

  goTo('screen-map');
  initMapDrag();
}

function updateMapTransform() {
  const img = document.getElementById('map-bg');
  const layer = document.getElementById('hotspot-layer');
  const t = `translate(${mapX}px, ${mapY}px) scale(${mapScale})`;
  img.style.transform = t;
  layer.style.transform = t;
}

function closeMap() {
  goTo(lastScreen);
}

function initMapDrag() {
  const container = document.getElementById('screen-map');
  let isDragging = false;
  let startX, startY;
  let lastDist = 0;

  const fresh = container.cloneNode(true);
  container.parentNode.replaceChild(fresh, container);
  const c = document.getElementById('screen-map');

  c.addEventListener('mousedown',  e => { isDragging = true; startX = e.clientX - mapX; startY = e.clientY - mapY; });
  c.addEventListener('mousemove',  e => { if (!isDragging) return; mapX = e.clientX - startX; mapY = e.clientY - startY; updateMapTransform(); });
  c.addEventListener('mouseup',    () => isDragging = false);
  c.addEventListener('mouseleave', () => isDragging = false);

  c.addEventListener('touchstart', e => {
    if (e.touches.length === 1) { isDragging = true; startX = e.touches[0].clientX - mapX; startY = e.touches[0].clientY - mapY; }
    if (e.touches.length === 2) { lastDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); }
  });

  c.addEventListener('touchmove', e => {
    e.preventDefault();
    if (e.touches.length === 1 && isDragging) { mapX = e.touches[0].clientX - startX; mapY = e.touches[0].clientY - startY; updateMapTransform(); }
    if (e.touches.length === 2) {
      const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      mapScale = Math.min(Math.max(mapScale * (dist / lastDist), 0.5), 4);
      lastDist = dist;
      updateMapTransform();
    }
  }, { passive: false });

  c.addEventListener('touchend', () => isDragging = false);
}

// ============================================
// HOTSPOT BOTTOM SHEET
// ============================================
let hotspotExpanded = false;

function openHotspotSheet(buildingKey, hotspotId) {
  const b = buildings[buildingKey];
  const h = b.hotspots.find(h => h.id === hotspotId);

  document.getElementById('hotspot-name').textContent = h.label;
  document.getElementById('hotspot-code').textContent = h.code || '';
  document.getElementById('hotspot-description').textContent = h.description;
  document.getElementById('hotspot-tags').innerHTML = h.tags
    .map(tag => `<span class="programme-tag">${tag}</span>`).join('');
  buildGallery('hotspot-gallery', [], h.videos || [], h.media || null);

  hotspotExpanded = false;
  const hotspotSheet = document.getElementById('hotspot-sheet');
  hotspotSheet.classList.remove('expanded');
  hotspotSheet.dataset.buildingKey = buildingKey;
  hotspotSheet.dataset.hotspotId = hotspotId;
  document.getElementById('hotspot-expand-icon').textContent = '⤢';

  const overlay = document.getElementById('hotspot-overlay');
  overlay.classList.add('open');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => hotspotSheet.classList.add('visible'));
  });
}

function closeHotspotSheet(event) {
  if (event && event.target !== document.getElementById('hotspot-overlay')) return;
  const hotspotSheet = document.getElementById('hotspot-sheet');
  hotspotSheet.classList.remove('visible');
  setTimeout(() => {
    document.getElementById('hotspot-overlay').classList.remove('open');
    hotspotSheet.classList.remove('expanded');
    hotspotExpanded = false;
  }, 350);
}

function toggleHotspotExpand() {
  hotspotExpanded = !hotspotExpanded;
  const hotspotSheet = document.getElementById('hotspot-sheet');
  const hotspotIcon = document.getElementById('hotspot-expand-icon');
  const key = hotspotSheet.dataset.buildingKey;
  const hid = hotspotSheet.dataset.hotspotId;
  const h = buildings[key].hotspots.find(h => h.id === hid);

  hotspotSheet.classList.toggle('expanded', hotspotExpanded);
  hotspotIcon.textContent = hotspotExpanded ? '⤡' : '⤢';

  hotspotSheet.querySelectorAll('.gallery-slide').forEach(el => {
    el.style.height = hotspotExpanded ? '280px' : '160px';
  });

  document.getElementById('hotspot-description').textContent = hotspotExpanded
    ? (h.descriptionFull || h.description)
    : h.description;
}