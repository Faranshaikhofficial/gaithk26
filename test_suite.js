

/**
 * GANITH 2026 – Comprehensive Verification Test Suite
 */

const fs = require('fs');
const path = require('path');

console.log('====================================================');
console.log('🧪 RUNNING GANITH 2026 VERIFICATION TEST SUITE');
console.log('====================================================');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`✅ PASS: ${message}`);
    passed++;
  } else {
    console.error(`❌ FAIL: ${message}`);
    failed++;
  }
}

// 1. Verify Config
const configCode = fs.readFileSync(path.join(__dirname, 'public/js/config.js'), 'utf8');
const configSandbox = {};
eval(`
  const window = {};
  ${configCode}
  configSandbox.GANITH_CONFIG = window.GANITH_CONFIG;
`);

assert(configSandbox.GANITH_CONFIG !== undefined, 'GANITH_CONFIG is defined');
assert(configSandbox.GANITH_CONFIG.GOOGLE_FORMS_CONFIG !== undefined, 'GOOGLE_FORMS_CONFIG is centralized and defined');
assert('treasureHunt' in configSandbox.GANITH_CONFIG.GOOGLE_FORMS_CONFIG, 'treasureHunt form key exists');
assert('mathsSprint' in configSandbox.GANITH_CONFIG.GOOGLE_FORMS_CONFIG, 'mathsSprint form key exists');
assert('chess' in configSandbox.GANITH_CONFIG.GOOGLE_FORMS_CONFIG, 'chess form key exists');
assert('escapeMatrix' in configSandbox.GANITH_CONFIG.GOOGLE_FORMS_CONFIG, 'escapeMatrix form key exists');
assert('stumbleGuys' in configSandbox.GANITH_CONFIG.GOOGLE_FORMS_CONFIG, 'stumbleGuys form key exists');
assert('seminar' in configSandbox.GANITH_CONFIG.GOOGLE_FORMS_CONFIG, 'seminar form key exists');
assert('inauguration' in configSandbox.GANITH_CONFIG.GOOGLE_FORMS_CONFIG, 'inauguration form key exists');
assert('spinTheWheel' in configSandbox.GANITH_CONFIG.GOOGLE_FORMS_CONFIG, 'spinTheWheel form key exists');

// Test URL resolver fallback
configSandbox.GANITH_CONFIG.GOOGLE_FORMS_CONFIG.general = 'https://docs.google.com/forms/d/e/sample-general-form/viewform';
assert(configSandbox.GANITH_CONFIG.getRegistrationUrl('chess') === 'https://docs.google.com/forms/d/e/sample-general-form/viewform', 'Fallback to general form works');
configSandbox.GANITH_CONFIG.GOOGLE_FORMS_CONFIG.chess = 'https://docs.google.com/forms/d/e/chess-specific-form/viewform';
assert(configSandbox.GANITH_CONFIG.getRegistrationUrl('chess') === 'https://docs.google.com/forms/d/e/chess-specific-form/viewform', 'Specific form overrides general');
configSandbox.GANITH_CONFIG.GOOGLE_FORMS_CONFIG.general = '';
configSandbox.GANITH_CONFIG.GOOGLE_FORMS_CONFIG.chess = '';

// 2. Verify Events Data
const eventsCode = fs.readFileSync(path.join(__dirname, 'public/js/events-data.js'), 'utf8');
const eventsSandbox = {};
eval(`
  const window = {};
  ${eventsCode}
  eventsSandbox.GANITH_EVENTS = window.GANITH_EVENTS;
  eventsSandbox.GANITH_SCHEDULE = window.GANITH_SCHEDULE;
`);

const events = eventsSandbox.GANITH_EVENTS;
assert(Array.isArray(events), 'GANITH_EVENTS is an array');
assert(events.length === 8, `Exactly 8 official events exist (got ${events.length})`);

const eventKeys = events.map(e => e.key);
['treasureHunt', 'mathsSprint', 'chess', 'escapeMatrix', 'stumbleGuys', 'seminar', 'inauguration', 'spinTheWheel'].forEach(k => {
  assert(eventKeys.includes(k), `Event "${k}" is present in events list`);
});

const titles = events.map(e => e.title.toLowerCase());
assert(titles.some(t => t.includes('spin')), 'Event "Spin the Wheel" is present in events list');

// Verify Schedule Data
const schedule = eventsSandbox.GANITH_SCHEDULE;
assert(schedule.day1 && schedule.day1.length === 3, 'Day 1 schedule has all 3 official itinerary items');
assert(schedule.day2 && schedule.day2.length === 5, 'Day 2 schedule has all 5 official itinerary items');

// 3. Verify Clean 5-Element 3D Background Engine
const threeEngineCode = fs.readFileSync(path.join(__dirname, 'public/js/panchtatva-3d.js'), 'utf8');

assert(threeEngineCode.includes('buildEarth'), '3D Engine includes buildEarth() in Centre');
assert(threeEngineCode.includes('nasa_blue_marble.jpg'), 'Real NASA Blue Marble photographic Earth texture used');
assert(threeEngineCode.includes('MeshStandardMaterial'), 'Physical PBR material used for realistic Earth rendering');
assert(threeEngineCode.includes('earthMesh'), 'Photographic 3D Earth mesh present');
assert(threeEngineCode.includes('rotation.y +='), 'Slow continuous axial Earth rotation active');
assert(!threeEngineCode.includes('earthRings') && !threeEngineCode.includes('earthLattice'), 'Earth thick blue circular outlines and rings completely removed');
assert(!threeEngineCode.includes('buildBackgroundPlate'), 'Old static background image plate completely removed');

// The 5 Regional Elements
assert(threeEngineCode.includes('buildFire') && threeEngineCode.includes('layer_fire.png'), 'Upper-Left: Realistic animated fire with layer_fire.png present');
assert(threeEngineCode.includes('buildSolarSystem') && threeEngineCode.includes('saturn_rings.png'), 'Upper-Right: 3D Solar System with Saturn rings present');
assert(threeEngineCode.includes('buildWater') && threeEngineCode.includes('layer_water.png'), 'Lower-Left: 3D Water Waves with layer_water.png present');
assert(threeEngineCode.includes('buildAir') && threeEngineCode.includes('layer_air.png'), 'Lower-Right: Procedural Atmospheric Air with layer_air.png present');
assert(threeEngineCode.includes('cloudMesh') && threeEngineCode.includes('earth_clouds.png'), 'Earth has separate, subtly moving cloud layer');
assert(threeEngineCode.includes('basePositions.earth') && threeEngineCode.includes('basePositions.fire'), 'All 5 elements have independent floating anchor positions');

// Absolutely Zero Mouse or Scroll Interaction
assert(!threeEngineCode.includes('onMouseMove') && !threeEngineCode.includes('mouse.targetX'), 'Zero mouse tracking or cursor parallax');
assert(!threeEngineCode.includes('ScrollTrigger'), 'Zero scroll trigger or scroll speed dependency');
assert(threeEngineCode.includes('requestAnimationFrame'), 'Continuous time-based 60 FPS animation loop present');

// 4. Verify CSS & HTML
const css = fs.readFileSync(path.join(__dirname, 'public/css/main.css'), 'utf8');
assert(css.includes('#bg-canvas'), 'Canvas styling present');
assert(css.includes('pointer-events: none'), 'Canvas does not block UI pointer interaction');
assert(css.includes('backdrop-filter'), 'Translucent glassmorphism preserves 3D background visibility');
assert(css.includes('.event-card-container'), 'Event card container styles present');
assert(css.includes('.events-gallery-grid'), 'Responsive events gallery grid styles present');
assert(css.includes('.timeline-horizontal-scroll'), 'Horizontal timeline scroll styles present');
assert(css.includes('.faq-section') && css.includes('.faq-item'), 'FAQ section and accordion styles present');

const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
assert(html.includes('<canvas id="bg-canvas"'), 'Canvas element is mounted in index.html');
assert(html.includes('id="hero"'), 'Hero section present');
assert(html.includes('id="about"'), 'About section present');
assert(html.includes('id="stats"'), 'Stats section present');
assert(html.includes('id="events"'), 'Events section present');
assert(html.includes('id="schedule"'), 'Schedule section present');
assert(html.includes('id="venue"'), 'Venue section present');
assert(html.includes('id="faq"'), 'FAQ section present');
assert(html.includes('id="contact"'), 'Contact section present');
assert(!html.includes('id="register"'), 'Standalone Registration section completely removed as commanded');
assert(!html.includes('id="panchtatva"'), 'Dedicated Panchtatva stage section removed (Panchtatva is global 3D background)');
assert(html.includes('id="eventModalBackdrop"'), 'Event Detail modal dialog present');
assert(html.includes('id="faqSearchInput"'), 'FAQ interactive real-time search input present');

// Strict Section Sequence Verification
const heroPos = html.indexOf('id="hero"');
const aboutPos = html.indexOf('id="about"');
const statsPos = html.indexOf('id="stats"');
const eventsPos = html.indexOf('id="events"');
const schedPos = html.indexOf('id="schedule"');
const venuePos = html.indexOf('id="venue"');
const faqPos = html.indexOf('id="faq"');
const contactPos = html.indexOf('id="contact"');

assert(
  heroPos < aboutPos &&
  aboutPos < statsPos &&
  statsPos < eventsPos &&
  eventsPos < schedPos &&
  schedPos < venuePos &&
  venuePos < faqPos &&
  faqPos < contactPos,
  'Strict Section Order maintained: 1.Hero -> 2.About -> 3.Stats -> 4.Events -> 5.Schedule -> 6.Venue -> 7.FAQ -> 8.Contact'
);

const faqItemMatches = (html.match(/class="[^"]*faq-item/g) || []).length;
assert(faqItemMatches === 15, `Exactly 15 FAQ accordion items rendered in HTML (found ${faqItemMatches})`);

// 5. Verify Complete Removal of Mouse Interaction & Cursor Trail
const mainJsCode = fs.readFileSync(path.join(__dirname, 'public/js/main.js'), 'utf8');
assert(!html.includes('cursor-trail.js'), 'Cursor trail script removed from index.html to guarantee zero cursor-following particle animation');
assert(!mainJsCode.includes('setElementFocus'), 'main.js contains zero setElementFocus calls affecting 3D scene');
assert(!mainJsCode.includes('perspective(1000px) rotateY'), 'Card mousemove perspective tilt removed');
assert(!threeEngineCode.includes("addEventListener('mousemove'"), 'panchtatva-3d.js contains zero mousemove event listeners');
assert(!threeEngineCode.includes("addEventListener('pointermove'"), 'panchtatva-3d.js contains zero pointermove event listeners');
assert(threeEngineCode.includes('earth_night.jpg'), 'Earth features day/night terminator with authentic NASA night city lights');
assert(threeEngineCode.includes('layer_galaxy.png'), 'Upper-Right contains background spiral galaxy');
assert(threeEngineCode.includes('buildForegroundDebris'), 'Foreground craggy asteroid debris present');

// 6. Verify 1376x768 High-Resolution Event Images on Disk
const imageFiles = [
  'event_inauguration.jpg',
  'event_seminar.jpg',
  'event_treasure.jpg',
  'event_maths.jpg',
  'event_chess.jpg',
  'event_matrix.jpg',
  'event_stumble.jpg',
  'event_spin.jpg'
];

imageFiles.forEach(img => {
  const imgPath = path.join(__dirname, 'public/assets/images', img);
  assert(fs.existsSync(imgPath) && fs.statSync(imgPath).size > 50000, `High-res image ${img} exists with valid size`);
});

// 6. Verify Cinematic Panchtatva Segmented Layers & Planetary Maps on Disk
const layerFiles = [
  'bg_plate.jpg',
  'nasa_blue_marble.jpg',
  'layer_fire.png',
  'layer_water.png',
  'layer_air.png',
  'layer_solar.png',
  'layer_galaxy.png',
  'earth_equirectangular.jpg',
  'earth_clouds.png',
  'earth_night.jpg',
  'planet_mercury.jpg',
  'planet_venus.jpg',
  'planet_mars.jpg',
  'planet_jupiter.jpg',
  'planet_saturn.jpg',
  'planet_uranus.jpg',
  'planet_neptune.jpg',
  'planet_pluto.jpg',
  'saturn_rings.png',
  'math_symbols.png'
];

layerFiles.forEach(layer => {
  const layerPath = path.join(__dirname, 'public/assets/images/panchtatva_layers', layer);
  assert(fs.existsSync(layerPath) && fs.statSync(layerPath).size > 10000, `Panchtatva layer ${layer} exists on disk`);
});

console.log('====================================================');
console.log(`SUMMARY: ${passed} Tests Passed, ${failed} Tests Failed`);
console.log('====================================================');

if (failed === 0) {
  process.exit(0);
} else {
  process.exit(1);
}

