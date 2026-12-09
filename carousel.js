const carouselData = [
  {
    logo: "logos/apple.png",
    title: "Apple",
    role: "Product Operations Intern · Summer 2024",
    desc: "Designed optical testing systems and robotic enclosures with safety controls for DOE research and R&D test automation.",
    skills: [
      "Siemens NX",
      "Teamcenter",
      "Mechanical Design",
      "3D Printing",
      "Rapid Prototyping",
      "Budgeting",
      "CAD Modeling"
    ]
  },
  {
    logo: "logos/arcadis.jpg",
    title: "Arcadis",
    role: "Mechanical Engineering Intern · Winter 2024",
    desc: "Reviewed shop drawings and submittals, modeled HVAC systems, and performed airflow calculations for exhaust and plumbing systems in buildings.",
    skills: [
      "Revit",
      "MicroStation",
      "HVAC Design",
      "Airflow & Thermal Loads",
      "Shop Drawing Review",
      "Excel",
      "AutoCAD"
    ]
  },
  {
    logo: "logos/christie.png",
    title: "Christie Digital Systems",
    role: "Advanced Research & Collaboration Intern · Summer 2023",
    desc: "Developed a mobile autonomous robot with real-time focus adjustment using LiDAR, FLIR, and embedded systems for dynamic projection control.",
    skills: [
      "C",
      "Arduino",
      "Raspberry Pi",
      "Jetson Nano",
      "LiDAR",
      "FLIR Camera",
      "Embedded Systems",
      "WebSocket",
      "Docker"
    ]
  },
  {
    logo: "logos/friendlier.png",
    title: "Friendlier",
    role: "Software Developer · Fall 2023",
    desc: "Revamped customer-facing UI/UX in Vue.js and optimized backend APIs to support invoicing, notifications, and national multi-language rollout.",
    skills: [
      "Vue.js",
      "Node.js",
      "REST APIs",
      "Stripe",
      "Firebase",
      "Firestore",
      "UI/UX Design",
      "Flutter",
      "Cloud Functions"
    ]
  },
  {
    logo: "logos/aboard.jpg",
    title: "Aboard",
    role: "Full Stack Developer · Winter 2022",
    desc: "Improved customer UI/UX and refactored frontend components to boost usability and efficiency across the scheduling platform.",
    skills: [
      "React.js",
      "Node.js",
      "JavaScript",
      "REST APIs",
      "Hasura",
      "GraphQL",
      "UI/UX Design",
      "Docker"
    ]
  },
  {
    logo: "logos/waterloo.png",
    title: "University of Waterloo",
    role: "Website Migration Support Intern · Spring 2021",
    desc: "Migrated and reorganized departmental websites using Drupal; improved traffic and user experience with analytics and UI/UX adjustments.",
    skills: [
      "Drupal 8",
      "HTML",
      "CSS",
      "Google Analytics",
      "Google Data Studio",
      "WCMS 3.0",
      "User Flow Analysis"
    ]
  }
];

function initExperienceCarousel() {
  const wrapper = document.getElementById("experienceCarousel");
  const track = document.getElementById("carouselTrack");
  const dotsContainer = document.getElementById("carouselDots");
  const prevBtn = document.getElementById("prevArrow");
  const nextBtn = document.getElementById("nextArrow");
  const statusEl = document.getElementById("carouselStatus");

  if (!wrapper || !track || !dotsContainer || !prevBtn || !nextBtn) {
    return;
  }

  const total = carouselData.length;
  const CLONE_COUNT = 2; // Keeps side neighbors visible during wrap-around on 3-up desktop view
  const extendedData = [
    ...carouselData.slice(-CLONE_COUNT),
    ...carouselData,
    ...carouselData.slice(0, CLONE_COUNT)
  ];

  let trackIndex = CLONE_COUNT; // Points to real index 0 initially
  let touchStartX = null;

  function getVisibleCount() {
    return window.innerWidth < 768 ? 1 : 3;
  }

  function getRealIndex(pos) {
    return ((pos - CLONE_COUNT) % total + total) % total;
  }

  function createSlide(entry, slotIndex) {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";
    slide.dataset.slot = String(slotIndex);

    const skillsMarkup = entry.skills
      .map(skill => `<span class="skill-pill">${skill}</span>`)
      .join("");

    slide.innerHTML = `
      <article class="carousel-card">
        <div class="carousel-logo-wrap">
          <img src="${entry.logo}" alt="${entry.title} logo" loading="lazy" />
        </div>
        <h3>${entry.title}</h3>
        <p class="carousel-role">${entry.role}</p>
        <p class="carousel-desc">${entry.desc}</p>
        <div class="carousel-skills">${skillsMarkup}</div>
      </article>
    `;

    slide.addEventListener("click", () => {
      if (getVisibleCount() === 1) return;
      if (slotIndex === trackIndex - 1) {
        step(-1);
      } else if (slotIndex === trackIndex + 1) {
        step(1);
      }
    });

    return slide;
  }

  // Render slides
  track.innerHTML = "";
  const slides = extendedData.map((entry, slotIndex) => {
    const el = createSlide(entry, slotIndex);
    track.appendChild(el);
    return el;
  });

  // Render dots
  dotsContainer.innerHTML = "";
  const dots = carouselData.map((entry, realIdx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `View ${entry.title} experience`);
    dot.addEventListener("click", () => goToRealIndex(realIdx));
    dotsContainer.appendChild(dot);
    return dot;
  });

  function applyPosition(instant = false) {
    const visibleCount = getVisibleCount();
    const leftSlot = visibleCount === 3 ? trackIndex - 1 : trackIndex;
    const shiftPercent = leftSlot * (100 / visibleCount);

    if (instant) {
      track.classList.add("no-transition");
    } else {
      track.classList.remove("no-transition");
    }

    track.style.transform = `translate3d(-${shiftPercent}%, 0, 0)`;

    const activeReal = getRealIndex(trackIndex);
    slides.forEach((slide, slotIndex) => {
      const isCurrent = slotIndex === trackIndex;
      slide.classList.toggle("active", isCurrent);
      slide.setAttribute("aria-hidden", isCurrent ? "false" : "true");
    });

    dots.forEach((dot, i) => {
      const isActive = i === activeReal;
      dot.classList.toggle("active", isActive);
      dot.setAttribute("aria-current", isActive ? "true" : "false");
    });

    if (statusEl) {
      const currentEntry = carouselData[activeReal];
      statusEl.textContent = `${activeReal + 1} / ${total} — ${currentEntry.title}`;
    }

    if (instant) {
      // Flush style changes before re-enabling transitions on next interaction
      void track.offsetWidth;
    }
  }

  function normalizeLoopIfNeeded() {
    if (trackIndex >= total + CLONE_COUNT) {
      trackIndex -= total;
      applyPosition(true);
    } else if (trackIndex < CLONE_COUNT) {
      trackIndex += total;
      applyPosition(true);
    }
  }

  function step(delta) {
    // If user clicks rapidly while sitting on a cloned slide, silently snap first
    normalizeLoopIfNeeded();
    trackIndex += delta;
    applyPosition(false);
  }

  function goToRealIndex(targetReal) {
    normalizeLoopIfNeeded();
    const currentReal = getRealIndex(trackIndex);
    if (targetReal === currentReal) return;

    // Wrap smoothly across seam when jumping between first and last slide
    if (currentReal === total - 1 && targetReal === 0) {
      trackIndex = total + CLONE_COUNT;
    } else if (currentReal === 0 && targetReal === total - 1) {
      trackIndex = CLONE_COUNT - 1;
    } else {
      trackIndex = CLONE_COUNT + targetReal;
    }

    applyPosition(false);
  }

  track.addEventListener("transitionend", event => {
    if (event.target !== track || event.propertyName !== "transform") {
      return;
    }
    normalizeLoopIfNeeded();
  });

  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));

  wrapper.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  });

  track.addEventListener(
    "touchstart",
    event => {
      touchStartX = event.changedTouches[0].clientX;
    },
    { passive: true }
  );

  track.addEventListener(
    "touchend",
    event => {
      if (touchStartX === null) return;
      const dx = event.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 40) {
        step(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      normalizeLoopIfNeeded();
      applyPosition(true);
    }, 80);
  });

  // Initial render without animation
  applyPosition(true);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initExperienceCarousel);
} else {
  initExperienceCarousel();
}
