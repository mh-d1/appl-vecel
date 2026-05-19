/* =========================
   ELEMENTS
========================= */

const panels =
document.querySelectorAll(".panel");

const progress =
document.querySelector(".progress");

const heroTitle =
document.querySelector(".hero-title");

const heroBg =
document.querySelector(".hero-bg");

const links =
document.querySelectorAll(".links a");

const bubble =
document.querySelector(".nav-bubble");

/* =========================
   PANEL EFFECT
========================= */

function updatePanels(){

  const scrollTop =
  window.scrollY;

  const docHeight =
  document.body.scrollHeight -
  window.innerHeight;

  const percent =
  (scrollTop / docHeight) * 100;

  /* progress */

  if(progress){

    progress.style.width =
    `${percent}%`;

  }

  /* active panel */

  panels.forEach(panel => {

    const rect =
    panel.getBoundingClientRect();

    const visible =
      rect.top <
      window.innerHeight * 0.6 &&

      rect.bottom >
      window.innerHeight * 0.4;

    panel.classList.toggle(
      "active",
      visible
    );

  });

  /* hero parallax */

  if(heroTitle){

    heroTitle.style.transform =
    `translateY(${scrollTop * 0.08}px)`;

  }

  if(heroBg){

    heroBg.style.transform =
    `scale(${1 + scrollTop / 7000})`;

  }

}

/* =========================
   NAVBAR BUBBLE
========================= */

function moveBubble(element){

  if(!bubble || !element) return;

  bubble.style.width =
  `${element.offsetWidth}px`;

  bubble.style.left =
  `${element.offsetLeft}px`;

}

/* =========================
   ACTIVE PAGE
========================= */

const currentPage =
window.location.pathname
.split("/")
.pop();

let activeLink = null;

links.forEach(link => {

  const href =
  link.getAttribute("href");

  const active =
    href === currentPage ||

    (
      currentPage === "" &&
      href === "index.html"
    );

  if(active){

    activeLink = link;

    moveBubble(link);

  }

});

/* =========================
   HOVER EFFECT
========================= */

links.forEach(link => {

  link.addEventListener(
    "mouseenter",
    () => {

      moveBubble(link);

    }
  );

});

/* =========================
   RETURN ACTIVE
========================= */

const nav =
document.querySelector(".links");

if(nav){

  nav.addEventListener(
    "mouseleave",
    () => {

      if(activeLink){

        moveBubble(activeLink);

      }

    }
  );

}

/* =========================
   EVENTS
========================= */

window.addEventListener(
  "scroll",
  updatePanels
);

window.addEventListener(
  "resize",
  () => {

    if(activeLink){

      moveBubble(activeLink);

    }

  }
);

/* =========================
   INIT
========================= */

updatePanels();