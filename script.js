const $ = id => document.getElementById(id);

const opening = $('opening');
const celebration = $('celebration');
const loveScreen = $('loveScreen');
const finalScreen = $('finalScreen');

const music = $('openingMusic');
const celebrationSound = $('celebrationSound');

const nicknames = [
  'My Lihawww ❤️',
  'Meri Shehzadi 👑',
  'My Ras Malai 🍬',
  'My Jaawn 🥹',
  'My Princess 💗',
  'My Moon 🌙',
  'My Sunshine ☀️',
  'My Cutie 🧸',
  'My Angel 😇',
  'My Precious Soul 💞',
  'My Beautiful Girl 🌹',
  'My Sweetheart 💓',
  'My Little Star ⭐',
  'My Happiness 🦋',
  'My Everything ❤️',
  'My Queen 👑',
  'My Dream Girl 💕',
  'My Forever Smile 😊',
  'My Lovely Talihaa 💝',
  'My World 🌎'
];

let loveCount = 0;
let loveInterval = null;
let musicStarted = false;

// Background music
// Browser autoplay restrictions may require the first user interaction.
function startBackgroundMusic() {
  if (musicStarted) return;

  music.volume = 0.25;

  music.play()
    .then(() => {
      musicStarted = true;

      document.removeEventListener('pointerdown', startBackgroundMusic);
      document.removeEventListener('keydown', startBackgroundMusic);
      document.removeEventListener('click', startBackgroundMusic);
    })
    .catch(() => {
      // Try again after the visitor interacts with the page.
    });
}

// Try autoplay as soon as the page loads.
window.addEventListener('load', () => {
  startBackgroundMusic();

  document.addEventListener('pointerdown', startBackgroundMusic);
  document.addEventListener('keydown', startBackgroundMusic);
  document.addEventListener('click', startBackgroundMusic);
});

function show(screen) {
  [opening, celebration, loveScreen, finalScreen].forEach(s => {
    s.classList.add('hidden');
  });

  screen.classList.remove('hidden');
  window.scrollTo(0, 0);
}

function rain(items, amount) {
  for (let i = 0; i < amount; i++) {
    setTimeout(() => {
      const el = document.createElement('div');

      el.className = 'falling';
      el.textContent = items[Math.floor(Math.random() * items.length)];
      el.style.left = Math.random() * 100 + 'vw';
      el.style.fontSize = (18 + Math.random() * 25) + 'px';
      el.style.animationDuration = (3 + Math.random() * 4) + 's';

      document.body.appendChild(el);

      setTimeout(() => el.remove(), 7500);
    }, i * 45);
  }
}

// Open gift
$('openGift').addEventListener('click', () => {
  // Make sure music starts if autoplay was blocked.
  startBackgroundMusic();

  $('gift').classList.add('explosion');

  celebrationSound.volume = 0.7;
  celebrationSound.currentTime = 0;
  celebrationSound.play().catch(() => {});

  rain(['🎈', '💗', '🌸', '✨', '🎊', '💖', '🌹'], 100);

  setTimeout(() => {
    show(celebration);
  }, 850);
});

// Open 1000 reasons screen
$('loveButton').addEventListener('click', () => {
  show(loveScreen);

  // Do not restart background music here.
  startLoveLines();
});

// Display 1000 love lines
function startLoveLines() {
  if (loveInterval) return;

  loveInterval = setInterval(() => {
    if (loveCount >= 1000) {
      clearInterval(loveInterval);
      loveInterval = null;

      $('finishButton').classList.remove('hidden');
      return;
    }

    loveCount++;

    const line = document.createElement('div');
    line.className = 'love-line';

    const nickname = nicknames[(loveCount - 1) % nicknames.length];

    line.textContent = `I Love You, ${nickname} 💗`;

    $('loveContainer').appendChild(line);
    $('counter').textContent = `${loveCount} / 1000`;

    if (loveCount % 5 === 0) {
      line.scrollIntoView({
        behavior: 'smooth',
        block: 'end'
      });
    }

  }, 100);
}

// Final surprise
$('finishButton').addEventListener('click', () => {
  show(finalScreen);

  // Background music continues without restarting.
  rain(['❤️', '👑', '🌹', '💗', '✨'], 80);
});
