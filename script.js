const myPhotoFiles = [
  "photo1.jpg",
  "photo2.png",
  "studio-shot.webp"
];

const extraPhotoItems = myPhotoFiles.map((file, i) => ({
  id: 100 + i,
  cat: "photos",
  tag: "Photos",
  title: file.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
  desc: "Uploaded to J.R Studio.",
  thumb: file, //  images.jpg,bird.jpg,ppp.jpg`images/${file}`
  type: "image"
}));const mediaItems = [
  {
    id: 1, cat: "photos", tag: "Photos",
    title: "Neon Studio Portrait Series",
    desc: "High-contrast commercial lighting & color grading.",
    thumb: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
    type: "image"
  },
  {
    id: 2, cat: "videos", tag: "Videos",
    title: "Showreel Cut — 60s Promo",
    desc: "Fast-paced social & brand reel with sound design.",
    thumb: "https://images.unsplash.com/photo-1574717024653-61fd31146dce?auto=format&fit=crop&w=900&q=80",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    type: "video"
  },
  {
    id: 3, cat: "text", tag: "Text & Scripts",
    title: "Sci-Fi Teaser Script (Draft)",
    desc: "Scene breakdown, voiceover lines & pacing notes.",
    script: "EXT. COLOMBO SKYLINE - NIGHT\nRain streaks across neon reflections.\nVOICE (V.O.): 'Every frame holds a spark.'\nCUT TO: J.R Studio lens flare.",
    type: "text"
  },
  {
    id: 4, cat: "films", tag: "Films",
    title: "Short Film: Echoes in Frame",
    desc: "Narrative short with cinema camera grading.",
    thumb: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    type: "video"
  },
  {
    id: 5, cat: "cartoons", tag: "Cartoons",
    title: "Animated Pilot: Sparky & Gear",
    desc: "Stylized 2D/3D cartoon episode & character rig.",
    thumb: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    type: "video"
  },
  {
    id: 6, cat: "text", tag: "Text & Scripts",
    title: "Cartoon Episode Logline & Hook",
    desc: "Brand storytelling copy & episode pitch deck text.",
    script: "TITLE: SPARKY VS THE GRID\nLOGLINE: Two studio bots race to restore a lost broadcast before midnight.",
    type: "text"
  }
];

const grid = document.getElementById("mediaGrid");
const tabs = document.querySelectorAll(".tab-btn");
const searchInput = document.getElementById("searchInput");
let activeCat = "all";

function renderMedia() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = mediaItems.filter(item => {
    const matchCat = activeCat === "all" || item.cat === activeCat;
    const matchText = item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  grid.innerHTML = filtered.map(item => `
    <article class="media-card">
      <div class="media-thumb">
        <span class="media-tag">${item.tag}</span>
        ${item.type === "text"
          ? `<div class="script-preview">${item.script.replace(/</g, "&lt;")}</div>`
          : `<img src="${item.thumb}" alt="${item.title}" loading="lazy" />`
        }
      </div>
      <div class="media-body">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <button class="btn btn-ghost preview-btn" data-id="${item.id}">
          <i class="fa-solid fa-eye"></i> Preview
        </button>
      </div>
    </article>
  `).join("") || `<p style="color:var(--muted);grid-column:1/-1;text-align:center;">No matching items found.</p>`;

  document.querySelectorAll(".preview-btn").forEach(btn => {
    btn.addEventListener("click", () => openPreview(Number(btn.dataset.id)));
  });
}

const modal = document.getElementById("previewModal");
const modalStage = document.getElementById("modalStage");

function openPreview(id) {
  const item = mediaItems.find(m => m.id === id);
  if (!item) return;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalDesc").textContent = item.desc;
  if (item.type === "video") {
    modalStage.innerHTML = `<video src="${item.video}" controls autoplay playsinline></video>`;
  } else if (item.type === "text") {
    modalStage.innerHTML = `<div class="modal-text">${item.script}</div>`;
  } else {
    modalStage.innerHTML = `<img src="${item.thumb}" alt="${item.title}" />`;
  }
  modal.classList.remove("hidden");
}

function closePreview() {
  modal.classList.add("hidden");
  modalStage.innerHTML = "";
}

document.getElementById("closeModal").addEventListener("click", closePreview);
modal.addEventListener("click", e => { if (e.target === modal) closePreview(); });

tabs.forEach(btn => {
  btn.addEventListener("click", () => {
    tabs.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    renderMedia();
  });
});

searchInput.addEventListener("input", renderMedia);

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

const briefForm = document.getElementById("briefForm");
const formFeedback = document.getElementById("formFeedback");
briefForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const email = document.getElementById("clientEmail").value.trim();
  const service = document.getElementById("serviceType").value;
  const msg = document.getElementById("briefMsg").value.trim();

  if (!name || !email || !service || !msg) {
    formFeedback.textContent = "Please fill all required fields.";
    formFeedback.className = "feedback err";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formFeedback.textContent = "Enter a valid email address.";
    formFeedback.className = "feedback err";
    return;
  }
  formFeedback.textContent = `Thanks ${name}! Your ${service} brief is noted for J.R Studio.`;
  formFeedback.className = "feedback ok";
  briefForm.reset();
});

renderMedia();
