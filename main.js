// ========================
// JOB CARDS DATA POOL
// ========================
const jobsPool = [
  { icon: '📱', device: 'iPhone 13',       issue: 'Pantalla rota',       status: 'done' },
  { icon: '💻', device: 'Notebook HP',     issue: 'No enciende',         status: 'progress' },
  { icon: '🖥️', device: 'PC Gamer',       issue: 'Sin señal de video',  status: 'done' },
  { icon: '🎮', device: 'PlayStation 5',   issue: 'Lectora fallada',     status: 'progress' },
  { icon: '📱', device: 'Samsung S22',     issue: 'Batería hinchada',    status: 'done' },
  { icon: '💻', device: 'MacBook Air M1',  issue: 'Teclado roto',        status: 'progress' },
  { icon: '📱', device: 'Motorola G84',    issue: 'No carga',            status: 'done' },
  { icon: '🖥️', device: 'iMac 2020',     issue: 'Pantalla negra',      status: 'progress' },
  { icon: '🎮', device: 'Nintendo Switch', issue: 'Joystick drift',      status: 'done' },
  { icon: '📱', device: 'iPhone 15 Pro',   issue: 'Face ID sin función', status: 'progress' },
  { icon: '💻', device: 'Lenovo ThinkPad', issue: 'Bisagra rota',        status: 'done' },
  { icon: '📱', device: 'Xiaomi 13T',      issue: 'Micrófono sin audio', status: 'progress' },
];

// ========================
// CARD BUILDER
// ========================
function buildCard(job, slot) {
  const card = document.createElement('div');
  card.className = 'phone-card slot-' + slot;

  const isDone      = job.status === 'done';
  const statusClass = isDone ? '' : ' warning';
  const statusLabel = isDone ? '✅ Reparado hoy' : '🔧 En diagnóstico';

  card.innerHTML =
    '<div class="phone-screen">' +
      '<span class="phone-icon">' + job.icon + '</span>' +
      '<div class="phone-title">' + job.device + '</div>' +
      '<div class="phone-sub">'   + job.issue  + '</div>' +
    '</div>' +
    '<div class="phone-status' + statusClass + '">' +
      '<span class="status-dot"></span> ' + statusLabel +
    '</div>';

  return card;
}

// ========================
// INIT CARDS
// ========================
let nextJobIndex  = 2;   // slots 0 & 1 filled at start
let slotToReplace = 0;   // alternates 0 → 1 → 0 …
let isCycling     = false;

function initCards() {
  const container = document.querySelector('.hero-visual');
  if (!container) return;
  container.innerHTML = '';
  container.appendChild(buildCard(jobsPool[0], 0));
  container.appendChild(buildCard(jobsPool[1], 1));
}

// ========================
// CYCLE ONE CARD
// ========================
function cycleCard() {
  if (isCycling) return;
  isCycling = true;

  const container = document.querySelector('.hero-visual');
  if (!container) { isCycling = false; return; }

  const cards = container.querySelectorAll('.phone-card');
  if (cards.length < 2) { isCycling = false; return; }

  const cardOut = cards[slotToReplace];
  const nextJob = jobsPool[nextJobIndex % jobsPool.length];
  const slot    = slotToReplace;

  // EXIT animation
  cardOut.classList.add('card-exit');

  setTimeout(function() {
    const cardIn = buildCard(nextJob, slot);
    cardIn.classList.add('card-enter');
    container.replaceChild(cardIn, cardOut);

    setTimeout(function() {
      cardIn.classList.remove('card-enter');
      isCycling = false;
    }, 520);

    nextJobIndex++;
    slotToReplace = 1 - slotToReplace;
  }, 460);
}

// ========================
// START CYCLING
// ========================
initCards();
setInterval(cycleCard, 2800);

// ========================
// SCROLL REVEAL
// ========================
var reveals = document.querySelectorAll('.reveal');

var revealObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry, i) {
    if (entry.isIntersecting) {
      setTimeout(function() {
        entry.target.classList.add('visible');
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

reveals.forEach(function(el) { revealObserver.observe(el); });
