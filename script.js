
const $ = id => document.getElementById(id);

const intro = $('intro');
const universe = $('universe');
const planetModal = $('planetModal');
const finalModal = $('finalModal');

let discovered = new Set();

const planets = {
  moon: {
    icon: '🌙',
    title: 'Moon of Duas',
    message: `My dear Talihaa ❤️

May Allah bless your life with endless happiness.

May every difficulty become easier for you.
May your heart always find peace.
May your dreams come true in the most beautiful ways.

May you always have reasons to smile.

A thousand beautiful duas for you, Lihawww. 🤲💗`
  },

  love: {
    icon: '💗',
    title: 'Planet of Love',
    message: `Welcome to the planet of love! ❤️

You deserve kindness.
You deserve respect.
You deserve happiness.
You deserve beautiful memories.

Never forget how special and precious you are.

Sending a galaxy full of love to you, My Shehzadi! 👑`
  },

  cute: {
    icon: '🪐',
    title: 'Cute Planet',
    message: `A special planet for my Ras Malai! 🍬

Here you will find:
A million teddy bears 🧸
Endless flowers 🌸
Unlimited chocolates 🍫
And a whole sky full of hearts! 💕

Keep that beautiful smile shining, Lihawww!`
  },

  dreams: {
    icon: '⭐',
    title: 'Star of Dreams',
    message: `Look at the stars, Princess! ✨

Every star represents a beautiful dream.

May you achieve everything your heart wishes for.
May your efforts turn into success.
May your future be brighter than the brightest star.

The universe is full of possibilities.

Keep dreaming, Talihaa! 🌟`
  },

  rose: {
    icon: '🌹',
    title: 'Rose Planet',
    message: `A whole planet filled with roses for you! 🌹

Every flower carries a little wish:

A rose for your happiness.
A rose for your success.
A rose for your beautiful future.
A rose for every reason you deserve to smile.

Stay blessed and keep blooming, Princess! 💗`
  },

  treasure: {
    icon: '💎',
    title: 'Treasure Planet',
    message: `You have discovered a hidden treasure! 💎

Some treasures cannot be bought.
Some beautiful things cannot be measured.

Kindness, beautiful memories, happiness,
peace and countless blessings...

May your life always be rich in all these things.

You are truly a special person, Talihaa! ❤️`
  }
};

function show(element) {
  element.classList.remove('hidden');
}

function hide(element) {
  element.classList.add('hidden');
}

// STAR BACKGROUND

const canvas = $('stars');
const ctx = canvas.getContext('2d');

let stars = [];

function createStars() {
  const ratio = window.devicePixelRatio || 1;

  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;

  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  stars = Array.from({ length: 170 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 1.7 + .3,
    alpha: Math.random(),
    speed: Math.random() * .015 + .004
  }));
}

function animateStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  stars.forEach(star => {
    star.alpha += star.speed;

    const opacity = (Math.sin(star.alpha) + 1) / 2;

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${opacity})`;
    ctx.shadowBlur = 8;
    ctx.shadowColor = '#b98aff';
    ctx.fill();
  });

  requestAnimationFrame(animateStars);
}

createStars();
animateStars();

window.addEventListener('resize', createStars);

// SHOOTING STARS

function shootingStar() {
  const star = document.createElement('div');
  star.className = 'shooting-star';

  star.style.left = (30 + Math.random() * 80) + '%';
  star.style.top = (Math.random() * 70) + '%';

  $('shootingStars').appendChild(star);

  setTimeout(() => star.remove(), 1600);
}

setInterval(shootingStar, 2200);

// ENTER UNIVERSE

$('enterBtn').addEventListener('click', () => {
  hide(intro);
  show(universe);
  shootingStar();
});

// PLANET DISCOVERY

function updateProgress() {
  const total = discovered.size;

  $('progressBar').style.width = (total / 7 * 100) + '%';

  $('progressText').textContent =
    `${total} / 7 PLANETS DISCOVERED`;
}

function discoverPlanet(id) {
  if (id === 'princess') {
    discovered.add(id);
    updateProgress();
    show(finalModal);
    return;
  }

  const planet = planets[id];

  if (!planet) return;

  discovered.add(id);
  updateProgress();

  $('modalIcon').textContent = planet.icon;
  $('modalTitle').textContent = planet.title;
  $('modalMessage').textContent = planet.message;

  show(planetModal);
}

// PLANET CLICK EVENTS

document.querySelectorAll('.planet').forEach(planet => {
  planet.addEventListener('click', () => {
    const id = planet.dataset.planet;

    discoverPlanet(id);
  });
});

// CLOSE MESSAGE

$('closeModal').addEventListener('click', () => {
  hide(planetModal);
});

$('modalNext').addEventListener('click', () => {
  hide(planetModal);
});

$('finalClose').addEventListener('click', () => {
  hide(finalModal);
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// ESCAPE KEY

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    hide(planetModal);
    hide(finalModal);
  }
});
