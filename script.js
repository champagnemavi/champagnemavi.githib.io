// Easy to edit: add, remove, or change any sweet moment here!
const MOMENTS = [
  {
    image: 'images/moment-01.jpg',
    position: 'center 48%',
    title: 'Hand in Hand at Sunset',
    note: 'Standing by the water with you as the sky turned gold—my favorite kind of peace is holding your hand.'
  },
  {
    image: 'images/moment-02.jpg',
    position: 'center 45%',
    title: 'Stillness & Sunset Skies',
    note: 'Even when the whole world keeps moving, everything feels quiet and right whenever you look at me like that.'
  },
  {
    image: 'images/moment-03.jpg',
    position: 'center 42%',
    title: 'Wandering Together',
    note: 'Walking side by side through the arcade—no matter where we go, I never want to let go of your hand.'
  },
  {
    image: 'images/moment-04.jpg',
    position: 'center 25%',
    title: 'Cozy Movie Date',
    note: 'Sitting close in the dark theater with you beside me—half the time I am just smiling at how cute you are.'
  },
  {
    image: 'images/moment-05.jpg',
    position: 'center 28%',
    title: 'Carnival Lights & Silly Poses',
    note: 'Bright night lights, playful winks, and our goofy little poses—you make every ride feel like magic.'
  },
  {
    image: 'images/moment-06.jpg',
    position: 'center 24%',
    title: 'Up High, Close to You',
    note: 'A sweet kiss on the cheek above the glowing fairgrounds. Thank you for always making me feel so loved.'
  },
  {
    image: 'images/moment-07.jpg',
    position: 'center 24%',
    title: 'Cruising With My Favorite Person',
    note: 'Every car ride is my favorite trip when you are right there in the seat next to me.'
  },
  {
    image: 'images/moment-08.jpg',
    position: 'center 24%',
    title: 'Every Drive Feels Like Home',
    note: 'I could be stuck in traffic forever and still be the happiest guy alive as long as I am with you.'
  },
  {
    image: 'images/moment-09.jpg',
    position: 'center 22%',
    title: 'Soft Moments, Just Us',
    note: 'Cheek to cheek, warm and close—these quiet little selfies of us are treasures I will keep forever.'
  },
  {
    image: 'images/moment-10.jpg',
    position: 'center 25%',
    title: 'Salt Air & Endless Sand',
    note: 'Wide open beach skies and you looking effortlessly gorgeous—a memory I replay all the time.'
  }
];

const TOTAL_CARDS = MOMENTS.length + 2; // Intro card + 10 moments + Closing card
let currentCard = 0;

const envelopeView = document.getElementById('envelopeView');
const deckView = document.getElementById('deckView');
const envelope = document.getElementById('envelope');
const cardEl = document.getElementById('card');
const counterEl = document.getElementById('counter');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const closeCardBtn = document.getElementById('closeCardBtn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const effectsBtn = document.getElementById('effectsBtn');

const champagneArt = `
  <svg class="champagne-art" viewBox="0 0 240 220" fill="none" aria-hidden="true">
    <path d="M26 104 C44 90, 56 112, 74 96" stroke="#f0d27a" stroke-width="2" stroke-linecap="round"/>
    <path d="M40 130 C54 118, 66 134, 82 120" stroke="#6aa687" stroke-width="2" stroke-linecap="round"/>
    <circle cx="148" cy="48" r="3" fill="#f7dc88"/>
    <circle cx="164" cy="36" r="2.2" fill="#f7dc88"/>
    <circle cx="176" cy="54" r="3.5" fill="#e5bd60"/>
    <circle cx="192" cy="44" r="2.5" fill="#fff3c4"/>
    <path d="M52 54 L54 61 L61 63 L54 65 L52 72 L50 65 L43 63 L50 61 Z" fill="#fae59f"/>
    <path d="M186 20 L188 26 L194 28 L188 30 L186 36 L184 30 L178 28 L184 26 Z" fill="#fae59f"/>
    <circle cx="140" cy="70" r="6" fill="#fff8e1"/>
    <g transform="translate(102 138) rotate(36)">
      <rect x="-8" y="-80" width="16" height="35" rx="4" fill="#e5bd60"/>
      <path d="M-9 -46 C-16 -36, -24 -24, -24 -6 L-24 44 C-24 51, -18 55, -11 55 L11 55 C18 55, 24 51, 24 44 L24 -6 C24 -24, 16 -36, 9 -46 Z" fill="#17452f" stroke="#4c916d"/>
      <rect x="-14" y="-10" width="28" height="32" rx="4" fill="#f6dc8e"/>
      <text x="0" y="11" text-anchor="middle" font-size="14" fill="#17452f">♥</text>
    </g>
  </svg>
`;

function renderCard(index) {
  currentCard = Math.max(0, Math.min(TOTAL_CARDS - 1, index));

  if (currentCard === 0) {
    cardEl.innerHTML = `
      <div>
        <p class="eyebrow">EVERY LAUGH, EVERY MEMORY</p>
        <h2 class="toast-title">Cheers to us!</h2>
        <p class="toast-sub">for Cassandra, my love</p>
      </div>
      ${champagneArt}
      <div>
        <p class="card-sign" style="margin-bottom: 12px;">with love, your baby</p>
        <button type="button" class="btn-gold" id="toastBtn">Raise a glass ↗</button>
      </div>
    `;
    document.getElementById('toastBtn').onclick = () => renderCard(1);
  } else if (currentCard <= MOMENTS.length) {
    const m = MOMENTS[currentCard - 1];
    cardEl.innerHTML = `
      <div class="moment-top">
        <span>SWEET MOMENT</span>
        <span>${currentCard} OF ${MOMENTS.length}</span>
      </div>
      <div class="moment-photo" id="photoBox">
        <img src="${m.image}" alt="${m.title}" style="object-position: ${m.position}">
      </div>
      <div>
        <h2 class="moment-title">${m.title}</h2>
        <p class="moment-note">${m.note}</p>
      </div>
      <p class="card-sign">for Cassandra · from your baby ♥</p>
    `;
    document.getElementById('photoBox').onclick = () => {
      lightboxImg.src = m.image;
      lightboxImg.alt = m.title;
      lightbox.hidden = false;
    };
  } else {
    cardEl.innerHTML = `
      <div class="finale-body">
        <p class="eyebrow">ALWAYS & FOREVER</p>
        <h2 class="toast-title" style="font-size: 2.3rem;">I love you, Cassandra</h2>
        <p class="finale-letter">
          Thank you for every laugh, every sweet moment, every ride, and every memory we keep building together.
          No matter how many chapters pass, I will always choose you and hold you close.
        </p>
        <p class="card-sign">Forever yours, your baby ♥</p>
        <button type="button" class="btn-gold" id="replayBtn">Back to start ✦</button>
      </div>
    `;
    document.getElementById('replayBtn').onclick = () => renderCard(0);
  }

  counterEl.textContent = `${currentCard + 1} / ${TOTAL_CARDS}`;
  prevBtn.disabled = currentCard === 0;
  nextBtn.disabled = currentCard === TOTAL_CARDS - 1;
}

function openEnvelope() {
  envelope.classList.add('is-opening');
  setTimeout(() => {
    envelopeView.hidden = true;
    deckView.hidden = false;
    renderCard(0);
  }, 350);
}

envelope.addEventListener('click', openEnvelope);
envelope.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') openEnvelope();
});

prevBtn.addEventListener('click', () => renderCard(currentCard - 1));
nextBtn.addEventListener('click', () => renderCard(currentCard + 1));

closeCardBtn.addEventListener('click', () => {
  deckView.hidden = true;
  envelope.classList.remove('is-opening');
  envelopeView.hidden = false;
});

lightbox.addEventListener('click', () => { lightbox.hidden = true; });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') lightbox.hidden = true;
  if (!deckView.hidden && e.key === 'ArrowRight') renderCard(currentCard + 1);
  if (!deckView.hidden && e.key === 'ArrowLeft') renderCard(currentCard - 1);
});

// Simple floating gold sparkles on canvas
const canvas = document.getElementById('sparkles');
const ctx = canvas.getContext('2d');
let paused = false;
const dots = Array.from({ length: 34 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: 1 + Math.random() * 1.8,
  speed: 0.0002 + Math.random() * 0.0004
}));

function drawSparkles() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!paused) {
    ctx.fillStyle = 'rgba(246, 220, 142, 0.45)';
    for (const d of dots) {
      d.y = d.y < 0 ? 1 : d.y - d.speed;
      ctx.beginPath();
      ctx.arc(d.x * canvas.width, d.y * canvas.height, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  requestAnimationFrame(drawSparkles);
}
drawSparkles();

effectsBtn.addEventListener('click', () => {
  paused = !paused;
  effectsBtn.textContent = paused ? '▶ Play effects' : '|| Pause effects';
});
