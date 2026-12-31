
// ===================================
// OUR 2026 — A YEAR WRAPPED IN LOVE
// ===================================


// ===================================
// MEMORY GALLERY
// ===================================

const photos = [
  {
    src: "assets/memory-1.jpg",
    month: "JUNE 2026",
    title: "The beginning of this little collection.",
    caption: "The picture we took in front of Brookfields before going home.",
    tag: "a little piece of us ♡",
    m: "June"
  },
  {
    src: "assets/memory-2.jpg",
    month: "JULY 2026",
    title: "A moment, just the two of us.",
    caption: "The month of your birthday when I skipped the interview, and we went to Fun Mall and munched on some KFC.",
    tag: "side by side ♡",
    m: "July"
  },
  {
    src: "assets/memory-3.jpg",
    month: "AUGUST 2026",
    title: "The kind of memory that makes me smile.",
    caption: "The day I brought you to my house for the first time.",
    tag: "one for the scrapbook",
    m: "August"
  },
  {
    src: "assets/memory-4.jpg",
    month: "SEPTEMBER 2026",
    title: "Close enough to feel like home.",
    caption: "The day you brought me to your house for the first time.",
    tag: "soft little moment ♡",
    m: "September"
  },
  {
    src: "assets/memory-5.jpg",
    month: "OCTOBER 2026",
    title: "A smile worth keeping.",
    caption: "One of those photos that makes the camera roll feel like a treasure box.",
    tag: "my favourite frame",
    m: "October"
  },
  {
    src: "assets/november.jpeg",
    month: "NOVEMBER 2026",
    title: "A lovely day to remember.",
    caption: "Twinning in purple with my favourite person.",
    tag: "together in a frame",
    m: "November"
  },
  {
    src: "assets/memory-7.jpg",
    month: "DECEMBER 2026",
    title: "And here we are, at the end of the year.",
    caption: "The day I realised I'm happier whenever I'm with you. 🤎",
    tag: "last page of 2026 ♡",
    m: "December"
  }
];

let current = 0;

const image = document.getElementById("memoryImage");
const month = document.getElementById("memoryMonth");
const title = document.getElementById("memoryTitle");
const caption = document.getElementById("memoryCaption");
const count = document.getElementById("memoryCount");
const photoCaption = document.getElementById("photoCaption");
const polaroid = document.getElementById("polaroid");

function showPhoto(i) {
  if (
    i < 0 ||
    i >= photos.length ||
    !image ||
    !polaroid
  ) return;

  current = i;

  const p = photos[i];

  polaroid.style.opacity = "0";

  setTimeout(() => {
    image.src = p.src;
    image.alt = p.title;

    if (month) month.textContent = p.month;
    if (title) title.textContent = p.title;
    if (caption) caption.textContent = p.caption;

    if (count) {
      count.textContent =
        String(i + 1).padStart(2, "0") + " / 07";
    }

    if (photoCaption) {
      photoCaption.textContent = p.tag;
    }

    polaroid.style.opacity = "1";
  }, 180);

  document.querySelectorAll(".photo-thumb").forEach((b, j) => {
    b.classList.toggle("selected", j === i);
  });

  document.querySelectorAll(".month-tab").forEach(b => {
    b.classList.toggle("active", b.dataset.month === p.m);
  });
}


// Thumbnail navigation

document.querySelectorAll(".photo-thumb").forEach(button => {
  button.addEventListener("click", () => {
    showPhoto(Number(button.dataset.photo));
  });
});


// Month navigation

document.querySelectorAll(".month-tab").forEach(button => {
  button.addEventListener("click", () => {
    const index = photos.findIndex(
      photo => photo.m === button.dataset.month
    );

    if (index !== -1) {
      showPhoto(index);
    }
  });
});


// Show first memory

showPhoto(0);


// ===================================
// LOVE LETTER ENVELOPE
// ===================================

function openEnvelope() {
  const envelope = document.getElementById("envelope");
  const letterContent = document.getElementById("letterContent");
  const tapHint = document.getElementById("tapHint");

  if (!envelope) return;

  envelope.classList.add("open");

  if (letterContent) {
    letterContent.classList.add("show");
  }

  if (tapHint) {
    tapHint.textContent = "A little note, from me to you ♡";
  }
}

const envelope = document.getElementById("envelope");

if (envelope) {
  envelope.addEventListener("click", openEnvelope);

  envelope.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openEnvelope();
    }
  });
}


// Open letter button

const openLetterButton = document.getElementById("openLetter");

if (openLetterButton) {
  openLetterButton.addEventListener("click", () => {
    const letter = document.getElementById("letter");

    if (letter) {
      letter.scrollIntoView({
        behavior: "smooth"
      });

      setTimeout(openEnvelope, 650);
    }
  });
}


// ===================================
// SECRET MESSAGES
// ===================================

document.querySelectorAll(".secret-card").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("revealed");
  });
});


// ===================================
// FLOATING HEARTS AND STARS
// ===================================

const heartBox = document.querySelector(".floating-hearts");

function createFloatingSymbol() {
  if (!heartBox) return;

  const symbol = document.createElement("span");

  symbol.className = "heart";

  symbol.textContent =
    Math.random() > 0.5 ? "♡" : "✧";

  symbol.style.left = Math.random() * 100 + "%";

  symbol.style.fontSize =
    (12 + Math.random() * 17) + "px";

  symbol.style.animationDuration =
    (9 + Math.random() * 8) + "s";

  heartBox.appendChild(symbol);

  setTimeout(() => {
    symbol.remove();
  }, 18000);
}

// Create floating symbols periodically

if (heartBox) {
  setInterval(createFloatingSymbol, 1500);
}


// ===================================
// BACKGROUND MUSIC
// ===================================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

if (music && musicBtn) {

  musicBtn.addEventListener("click", async () => {

    if (music.paused) {

      try {
        await music.play();

        musicBtn.innerHTML =
          '♫ <span>Pause our tune</span>';

        musicBtn.setAttribute(
          "aria-label",
          "Pause background music"
        );

      } catch (error) {

        console.error("Music playback failed:", error);

        musicBtn.innerHTML =
          '♫ <span>Try playing again</span>';

      }

    } else {

      music.pause();

      musicBtn.innerHTML =
        '♫ <span>Play our tune</span>';

      musicBtn.setAttribute(
        "aria-label",
        "Play background music"
      );

    }

  });

  // Keep button text in sync if music ends or is paused elsewhere

  music.addEventListener("pause", () => {
    musicBtn.innerHTML =
      '♫ <span>Play our tune</span>';
  });

  music.addEventListener("play", () => {
    musicBtn.innerHTML =
      '♫ <span>Pause our tune</span>';
  });

}
