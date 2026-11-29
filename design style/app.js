const styles = [
  ["minimalism", "Less, with intention. Clean lines, quiet color, and room for every detail to breathe."],
  ["maximalism", "More is more. A joyful collision of color, pattern, type, and anything worth looking at."],
  ["swiss design", "A love of clarity: bold typography, a measured grid, and a little red to make it sing."],
  ["brutalism", "Raw structure, honest materials, and no interest in pretending to be polished."],
  ["surrealism", "A dream logic for the screen. Familiar shapes, rearranged into something unexpected."],
  ["neo-brutalism", "Playful blocks, punchy color, thick outlines, and shadows you can almost touch."],
  ["neo-classicalism", "Classical references return in a contemporary voice: ornament, proportion, and grace."],
  ["neumorphism", "Soft, sculpted surfaces seem to rise from or recede into a single gentle background."],
  ["scrapbook", "Cut, collected, and composed by hand. The happy evidence of someone making things."],
  ["glassmorphism", "Frosted panes, translucent layers, and light passing through the interface."],
  ["claymorphism", "Puffy, rounded forms with a soft 3D quality that feels warm and touchable."],
  ["bento grid", "A modular grid of little stories. Each compartment is its own useful, visual moment."],
  ["pixel art", "Tiny square building blocks make images with a deliberately digital, nostalgic charm."],
  ["conceptual sketch", "An idea still in motion: loose marks, annotations, and the trace of a thought."],
  ["luxury typography", "A typographic statement with restraint, craftsmanship, and room for a little mystery."],
  ["editorial design", "The art of pacing information with strong type, thoughtful composition, and a point of view."],
  ["y2k aesthetic", "A playful rewind to the turn of the millennium: chrome, candy color, and optimistic tech."],
  ["ethereal", "Soft focus, quiet gradients, and a little bit of lightness at the edges."],
  ["bohemian", "Natural textures and well-traveled color, gathered together with a free-spirited hand."],
  ["dark mode ui", "An interface tuned for the dark, where contrast and luminous details do the talking."],
  ["cyber punk", "Neon rebellion at the edges of tomorrow. High contrast, electric color, and coded attitude."],
  ["anthropomorphic", "The interface gets a face. Characters and familiar feelings make the digital feel human."],
  ["victorian", "Intricate detail, romantic ornament, and a nod to the beautiful drama of another era."],
  ["cybercore", "A sharper digital underground: scan lines, terminal green, and a signal from somewhere else."],
  ["synthwave", "Sunset gradients, retro-future horizons, and a soundtrack you can almost hear."],
  ["graffiti", "An unapologetic mark in public space. Street lettering, movement, and a voice of its own."],
  ["gothic", "Dark romanticism and old-world drama, reimagined with restraint for the screen."],
  ["media mixed", "Photography, illustration, texture, and type share the same canvas without asking permission."],
  ["wabi sabi", "An appreciation for the imperfect, the weathered, and the beauty of things left unfinished."]
];

const grid = document.querySelector("#styleGrid");
const count = document.querySelector("#styleCount");
let renderVersion = 0;

function renderStyles(items) {
  renderVersion += 1;
  const prefix = `style-${renderVersion}`;
  grid.innerHTML = items.map(([name, description], index) => {
    const title = name.replace(/\b\w/g, letter => letter.toUpperCase());
    const number = String(index + 1).padStart(2, "0");
    return `<article class="style-card" data-style="${name.replace(/\s+/g, "-")}" tabindex="0" role="button" aria-pressed="false" aria-label="Apply ${title} across the whole page" id="${prefix}-${index}">
      <div class="card-inner">
        <div class="card-face card-front"><div class="card-art ${name.replace(/\s+/g, "-")}" role="img" aria-label="Abstract ${title} style illustration"></div><div class="card-title"><span>${title}</span><span class="card-number">${number} &nbsp;↗</span></div></div>
        <div class="card-face card-back"><span class="card-number">FIELD NOTE / ${number}</span><p>${description}</p><span class="back-mark">✳</span></div>
      </div>
    </article>`;
  }).join("");
  count.textContent = `${items.length} OBJECTS IN THE INDEX`;
  const activeStyle = document.body.dataset.style;
  if (activeStyle) {
    grid.querySelectorAll(".style-card").forEach(card => {
      const selected = card.dataset.style === activeStyle;
      card.classList.toggle("is-selected", selected);
      card.setAttribute("aria-pressed", String(selected));
    });
  }
}

if (grid && count) renderStyles(styles);

function toggleCard(card) {
  const selected = card.dataset.style;
  if (document.body.dataset.style === selected) {
    delete document.body.dataset.style;
    document.querySelectorAll(".style-card").forEach(item => {
      item.classList.remove("is-selected");
      item.setAttribute("aria-pressed", "false");
    });
    updateLoginPreview("");
    const heroEyebrow = document.querySelector(".hero .eyebrow");
    if (heroEyebrow) heroEyebrow.innerHTML = '<span class="live-dot"></span> A FIELD GUIDE TO DIGITAL DESIGN';
    return;
  }
  document.body.dataset.style = selected;
  grid.querySelectorAll(".style-card").forEach(item => {
    const isSelected = item.dataset.style === selected;
    item.classList.toggle("is-selected", isSelected);
    item.setAttribute("aria-pressed", String(isSelected));
  });
  const title = selected.replace(/\b\w/g, letter => letter.toUpperCase());
  updateLoginPreview(title);
  const heroEyebrow = document.querySelector(".hero .eyebrow");
  if (heroEyebrow) heroEyebrow.innerHTML = `<span class="live-dot"></span> NOW VIEWING: ${title.toUpperCase()}`;
}

function updateLoginPreview(styleName) {
  const label = document.querySelector("#loginStyleName");
  const card = document.querySelector(".login-card");
  const heading = document.querySelector("#loginDemoTitle");
  if (label) label.textContent = `CURRENT STYLE · ${styleName || "EDITORIAL DEFAULT"}`;
  if (!card || !heading) return;
  const variations = {
    minimalism: ["Sign in.", "A quieter, simpler sign-in."],
    maximalism: ["Hello, superstar!", "More color. More welcome. More everything."],
    "swiss-design": ["SIGN IN.", "Clear type. Clear next step."],
    brutalism: ["LOG IN\nRIGHT NOW.", "No polish. No fuss. Just the form."],
    surrealism: ["Come on in.", "A familiar sign-in, from another world."],
    "neo-brutalism": ["HEY YOU!", "Big buttons. Bigger welcome."],
    "neo-classicalism": ["Welcome, again.", "A considered entrance with classical poise."],
    neumorphism: ["Ease back in.", "A soft place to sign in."],
    scrapbook: ["You’re back!", "A little handmade hello."],
    glassmorphism: ["Step inside.", "A welcome with a little transparency."],
    claymorphism: ["Hello, friend!", "Soft edges and a warm welcome."],
    "bento-grid": ["Your space awaits.", "Everything in its own neat place."],
    "pixel-art": ["PLAYER ONE", "Insert your details to continue."],
    "conceptual-sketch": ["Come on in…", "A login screen, still becoming."],
    "luxury-typography": ["Welcome back.", "A quieter, more considered entrance."],
    "editorial-design": ["A good day starts here.", "A little space. A clear invitation."],
    "y2k-aesthetic": ["Hey, you! ♡", "Log in and let’s go online."],
    ethereal: ["Find your way in.", "A softer kind of sign-in."],
    bohemian: ["Make yourself at home.", "Settle in and pick up where you left off."],
    "dark-mode-ui": ["Welcome back.", "Your space is waiting in the dark."],
    "cyber-punk": ["ACCESS THE GRID", "Credentials required. Make it count."],
    anthropomorphic: ["We saved you a seat!", "Your friendly neighborhood sign-in."],
    victorian: ["Your presence is requested.", "Pray, do come in."],
    cybercore: ["AUTH_REQUIRED_", "Enter credentials to establish a connection."],
    synthwave: ["Back to the future.", "Sign in and ride off into the neon."],
    graffiti: ["YOU’RE BACK!", "Your name, your space. Make your mark."],
    gothic: ["Enter, if you dare.", "The night is young. Your space awaits."],
    "media-mixed": ["Your story continues.", "Pick up right where you left off."],
    "wabi-sabi": ["Come as you are.", "A simple welcome, imperfections included."]
  };
  const [headline, description] = variations[styleName.toLowerCase().replace(/\s+/g, "-")] || ["A good day starts here.", "Sign in to continue to your space."];
  heading.textContent = headline;
  const intro = card.querySelector(".login-card-intro");
  if (intro) intro.textContent = description;
}

const loginForm = document.querySelector("#loginDemoForm");
const loginFeedback = document.querySelector("#loginFeedback");
loginForm?.addEventListener("submit", event => {
  event.preventDefault();
  if (loginFeedback) loginFeedback.textContent = "This is a visual demo—your details were not submitted or saved.";
});
document.querySelector("#demoProvider")?.addEventListener("click", () => {
  if (loginFeedback) loginFeedback.textContent = "Demo only—Google sign-in is not connected.";
});
document.querySelector("#forgotPassword")?.addEventListener("click", event => {
  event.preventDefault();
  if (loginFeedback) loginFeedback.textContent = "Password recovery is a visual demo and is not connected.";
});
document.querySelector("#signupLink")?.addEventListener("click", event => {
  event.preventDefault();
  if (loginFeedback) loginFeedback.textContent = "Account creation is a visual demo and is not connected.";
});

if (grid) {
  grid.addEventListener("click", event => {
    const card = event.target.closest(".style-card");
    if (card) toggleCard(card);
  });
  grid.addEventListener("keydown", event => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches(".style-card")) {
      event.preventDefault();
      toggleCard(event.target);
    }
  });
}

document.querySelector("#shuffleButton")?.addEventListener("click", () => {
  const shuffled = [...styles];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  renderStyles(shuffled);
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach(element => element.classList.add("is-visible"));
}

const tiltCard = document.querySelector("#tiltCard");
if (tiltCard) {
  const tiltStage = tiltCard.closest(".tilt-stage");
  tiltStage.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    const rect = tiltStage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    tiltCard.style.transform = `rotateX(${-y * 20}deg) rotateY(${x * 24}deg)`;
  });
  tiltStage.addEventListener("pointerleave", () => { tiltCard.style.transform = "rotateX(0) rotateY(0)"; });
}

const demo = document.querySelector("#demoObject");
if (demo) document.querySelectorAll(".transition-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".transition-button.active")?.classList.remove("active");
    button.classList.add("active");
    const animation = `animate-${button.dataset.transition}`;
    demo.classList.remove("animate-soft", "animate-slide", "animate-flip", "animate-spring");
    void demo.offsetWidth;
    demo.classList.add(animation);
  });
});

const scrollMeter = document.querySelector("#scrollMeter");
let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollMeter) scrollMeter.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
    const laptopSection = document.querySelector("#laptop");
    if (laptopSection) {
      const laptopObject = document.querySelector("#laptopObject");
      const laptopProgress = document.querySelector("#laptopProgress");
      const laptopChapter = document.querySelector("#laptopChapter");
      const laptopHeadline = document.querySelector("#laptopHeadline");
      const laptopDescription = document.querySelector("#laptopDescription");
      const stickyScene = laptopSection.querySelector(".laptop-sticky");
      const sectionTop = laptopSection.getBoundingClientRect().top + window.scrollY;
      const stickyTop = Number.parseFloat(window.getComputedStyle(stickyScene).top) || 0;
      const pinStart = sectionTop - stickyTop;
      const pinTravel = Math.max(1, laptopSection.offsetHeight - stickyScene.offsetHeight);
      const progress = Math.max(0, Math.min(1, (window.scrollY - pinStart) / pinTravel));
      const open = Math.max(0, Math.min(1, (progress - 0.28) / 0.42));
      laptopObject.style.setProperty("--turn", `${-34 + progress * 68}deg`);
      laptopObject.style.setProperty("--open", open.toFixed(3));
      laptopObject.style.setProperty("--lid-angle", `${-112 * open}deg`);
      laptopObject.style.setProperty("--base-angle", `${8 * open}deg`);
      laptopObject.style.setProperty("--scale", (0.82 + open * 0.12).toFixed(3));
      laptopObject.style.setProperty("--lift", `${Math.sin(progress * Math.PI) * 28}px`);
      laptopProgress.style.transform = `scaleX(${progress.toFixed(3)})`;
      const scenes = [
        ["01 / THE OBJECT", "A different<br>point of <em>view.</em>", "Scroll to turn the object. Stay a little longer to watch it open."],
        ["02 / THE TURN", "Turn the page.<br>See what <em>shifts.</em>", "A little perspective changes everything. Keep going to reveal what’s inside."],
        ["03 / THE REVEAL", "Open up<br>a new <em>world.</em>", "The screen opens, the world comes into view, and the object becomes an experience."]
      ];
      const chapter = progress < 0.34 ? 1 : progress < 0.68 ? 2 : 3;
      if (laptopChapter.dataset.current !== String(chapter)) {
        laptopChapter.dataset.current = String(chapter);
        laptopChapter.textContent = scenes[chapter - 1][0];
        laptopHeadline.innerHTML = scenes[chapter - 1][1];
        laptopDescription.textContent = scenes[chapter - 1][2];
      }
    }
    ticking = false;
  });
}, { passive: true });

window.addEventListener("resize", () => {
  const laptop = document.querySelector("#laptopObject");
  if (laptop) {
    laptop.style.removeProperty("--turn");
    laptop.style.removeProperty("--open");
  }
  window.dispatchEvent(new Event("scroll"));
}, { passive: true });

window.dispatchEvent(new Event("scroll"));

const swordStory = document.querySelector("#swordStory");
if (swordStory) {
  const swordObject = document.querySelector("#swordObject");
  const swordSticky = document.querySelector("#swordSticky");
  const swordProgress = document.querySelector("#swordProgress");
  const swordChapter = document.querySelector("#swordChapter");
  const swordHeadline = document.querySelector("#swordHeadline");
  const swordDescription = document.querySelector("#swordDescription");
  const swordCounter = document.querySelector("#swordCounter");
  const swordReadout = document.querySelector("#swordReadout");
  let swordTicking = false;
  const chapters = [
    ["01 / THE SILHOUETTE", "A line<br>through <em>time.</em>", "Begin with the silhouette. Let the light find its way along the edge.", "TEMPERED SILVER · 001"],
    ["02 / THE TURN", "Balance<br>in <em>motion.</em>", "A measured turn reveals the blade’s planes, its quiet symmetry, its balance.", "BALANCED STEEL · 002"],
    ["03 / THE DETAIL", "Made to<br>be <em>held.</em>", "Follow the fuller to the guard. Every line has a purpose; every detail earns its place.", "HAND-FORGED DETAIL · 003"],
    ["04 / THE REVEAL", "Find the<br>light <em>within.</em>", "One final turn. The edge catches the light, and the whole form comes into focus.", "EDGE OF LIGHT · 004"]
  ];
  const updateSword = () => {
    swordTicking = false;
    if (!swordObject || !swordSticky) return;
    const sectionTop = swordStory.getBoundingClientRect().top + window.scrollY;
    const stickyTop = Number.parseFloat(window.getComputedStyle(swordSticky).top) || 0;
    const travel = Math.max(1, swordStory.offsetHeight - swordSticky.offsetHeight);
    const progress = Math.max(0, Math.min(1, (window.scrollY - (sectionTop - stickyTop)) / travel));
    const chapterIndex = Math.min(chapters.length - 1, Math.floor(progress * chapters.length));
    const chapterNumber = chapterIndex + 1;
    swordObject.style.setProperty("--sword-turn", `${-34 + progress * 68}deg`);
    swordObject.style.setProperty("--sword-tilt", `${8 - progress * 16}deg`);
    swordObject.style.setProperty("--sword-scale", (0.86 + Math.sin(progress * Math.PI) * 0.13).toFixed(3));
    swordObject.style.setProperty("--sword-lift", `${Math.sin(progress * Math.PI * 2) * 15}px`);
    swordObject.style.setProperty("--sword-light", (0.2 + progress * 0.8).toFixed(2));
    if (swordProgress) swordProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
    if (swordStory.dataset.chapter !== String(chapterNumber)) {
      swordStory.dataset.chapter = String(chapterNumber);
      if (swordChapter) swordChapter.textContent = chapters[chapterIndex][0];
      if (swordHeadline) swordHeadline.innerHTML = chapters[chapterIndex][1];
      if (swordDescription) swordDescription.textContent = chapters[chapterIndex][2];
      if (swordReadout) swordReadout.textContent = chapters[chapterIndex][3];
      if (swordCounter) swordCounter.textContent = `${String(chapterNumber).padStart(2, "0")} — 04`;
    }
  };
  const requestSwordUpdate = () => {
    if (swordTicking) return;
    swordTicking = true;
    window.requestAnimationFrame(updateSword);
  };
  window.addEventListener("scroll", requestSwordUpdate, { passive: true });
  window.addEventListener("resize", requestSwordUpdate, { passive: true });
  requestSwordUpdate();
}