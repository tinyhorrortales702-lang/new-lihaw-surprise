
const $ = id => document.getElementById(id);

const opening = $('opening');
const celebration = $('celebration');
const loveScreen = $('loveScreen');
const finalScreen = $('finalScreen');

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

$('openGift').addEventListener('click', () => {
  $('gift').classList.add('explosion');

  const audio = $('celebrationSound');
  audio.volume = 0.7;
  audio.play().catch(() => {});

  rain(['🎈', '💗', '🌸', '✨', '🎊', '💖', '🌹'], 100);

  setTimeout(() => {
    show(celebration);
  }, 850);
});

$('loveButton').addEventListener('click', () => {
  show(loveScreen);

  // Start romantic music when the love button is tapped.
  const music = $('loveMusic');
  music.volume = 0.35;
  music.currentTime = 0;
  music.play().catch(() => {
    console.log('Music could not start. Check love.mp3.m4a file.');
  });

  startLoveLines();
});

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
      line.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }

  }, 100);
}

$('finishButton').addEventListener('click', () => {
  show(finalScreen);
  rain(['❤️', '👑', '🌹', '💗', '✨'], 80);
});window.addEventListener('load', () => {
  const music = $('loveMusic');
  music.volume = 0.25;

  music.play().catch(() => {
    const startMusic = () => {
      music.play().catch(() => {});
      document.removeEventListener('click', startMusic);
    };

    document.addEventListener('click', startMusic);
  });
});
