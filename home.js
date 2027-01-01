(() => {
  const find = selector => document.querySelector(selector);
  const root = document.documentElement;
  const nav = find("#navigation");
  const menu = find(".menu");
  function toggleMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", open);
  }
  menu.addEventListener("click", () => toggleMenu(!nav.classList.contains("open")));
  document.addEventListener("click", e => {
    if (!menu.contains(e.target)) toggleMenu(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      toggleMenu(false);
      menu.focus();
    }
  });

  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const motion = find(".motion");
  motion.hidden = still.matches;
  still.addEventListener("change", () => { motion.hidden = still.matches; });
  motion.addEventListener("click", () => {
    const paused = document.body.classList.toggle("still");
    motion.querySelector("path").setAttribute("d", paused ? "M6 4v16l13-8Z" : "M8 5v14M16 5v14");
    motion.querySelector("[data-lang=he]").textContent = paused ? "הפעלת תנועת הרקע" : "עצירת תנועת הרקע";
    motion.querySelector("[data-lang=en]").textContent = paused ? "Play background" : "Pause background";
  });

  const silk = find(".ribbons g");
  for (let i = 0; i < 30; i++) {
    const path = document.createElementNS(silk.namespaceURI, "path");
    path.setAttribute("d", `M0 ${170+i*5} C400 ${560-i*8} 800 ${40+i*11} 1070 ${255+i*2} S1330 ${30+i*6} 1510 ${55+i*4}`);
    path.setAttribute("opacity", .12 + i * .012);
    silk.append(path);
  }
  const dust = find(".dust");
  for (let i = 0; i < 84; i++) {
    const mote = document.createElement("i");
    const size = 1 + Math.random() * 2;
    mote.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*80}%;width:${size}px;height:${size}px;opacity:${Math.random()}`;
    dust.append(mote);
  }

  function clock() {
    const now = new Date();
    find(".clock time").textContent = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    find(".clock span").textContent = now.toLocaleDateString(root.lang, { weekday: "long", day: "numeric", month: "long" });
    find(".clock span").dir = root.dir;
    document.title = root.lang === "he" ? "Royal Frame — המסגרת המשפחתית החכמה" : "Royal Frame — Smart family photo frame";
  }
  clock();
  setInterval(clock, 10000);
  new MutationObserver(clock).observe(root, { attributes: true, attributeFilter: ["lang"] });

  const samples = [...document.querySelectorAll(".sample")];
  const picker = find(".picker");
  picker.hidden = false;
  let index = 0;
  function show(n) {
    index = (n + samples.length) % samples.length;
    const current = samples[index];
    const [photo, border] = current.querySelectorAll("img");
    art.classList.toggle("top-clock", /\/(sea|flowers)\.webp$/.test(border.src));
    find(".landscape").src = photo.src;
    find(".carving").src = border.src;
    find(".halo").style.backgroundImage = `url("${photo.src}")`;
    samples.forEach(item => item.setAttribute("aria-pressed", item === current));
    find(".selection").textContent = current.querySelector(`[data-lang="${root.lang}"]`).textContent;
    if (!still.matches) find(".artwork").animate([{ opacity: .68 }, { opacity: 1 }], {duration: 380});
  }
  samples.forEach((item, i) => item.addEventListener("click", () => show(i)));
  find(".next").addEventListener("click", () => show(index + 1));
  find(".previous").addEventListener("click", () => show(index - 1));
  picker.addEventListener("keydown", e => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    show(index + (e.key === "ArrowRight" ? 1 : -1));
    samples[index].focus();
  });
  const art = find(".artwork");
  let start;
  art.addEventListener("touchstart", e => { start = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
  art.addEventListener("touchend", e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(40, Math.abs(dy))) show(index + (dx < 0 ? 1 : -1));
    start = null;
  });

  // Keep the YouTube and guide links usable without JS or dialog support.
  if (window.HTMLDialogElement) {
    const filmLink = find(".film-link");
    const film = find("dialog.film");
    filmLink.setAttribute("aria-haspopup", "dialog");
    filmLink.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      // No player or third-party requests until the visitor chooses to watch.
      const player = document.createElement("iframe");
      player.title = root.lang === "he" ? "סרטון היכרות עם Royal Frame" : "Introducing Royal Frame";
      player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      player.referrerPolicy = "strict-origin-when-cross-origin";
      player.src = `https://www.youtube-nocookie.com/embed${filmLink.pathname}?autoplay=1&playsinline=1&rel=0&hl=${root.lang}`;
      film.append(player);
      film.showModal();
    });
    film.addEventListener("click", event => {
      if (event.target === film || event.target.closest(".close")) film.close();
    });
    film.addEventListener("close", () => {
      film.querySelector("iframe")?.remove();
      filmLink.focus({ preventScroll: true });
    });

    document.querySelectorAll(".guide-link").forEach(link => {
      const guide = find(link.hash);
      const dialog = document.createElement("dialog");
      dialog.setAttribute("aria-labelledby", guide.getAttribute("aria-labelledby"));
      document.body.append(dialog);
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        dialog.append(guide);
        dialog.showModal();
        dialog.scrollTop = 0;
      });
      dialog.addEventListener("click", event => {
        if (event.target === dialog || event.target.closest(".close")) {
          event.preventDefault();
          dialog.close();
        }
      });
      dialog.addEventListener("close", () => {
        find("#downloads").append(guide);
        link.focus({ preventScroll: true });
      });
    });
  }
  if (location.hash === "#short-link") find("#short-link").open = true;

  const pictures = document.querySelectorAll(".screens img");
  const topics = document.querySelectorAll(".walkthrough details");
  topics.forEach((topic, i) => topic.addEventListener("toggle", () => {
    if (!topic.open) return;
    topics.forEach(other => { if (other !== topic) other.open = false; });
    pictures.forEach((image, j) => { image.hidden = j !== i; });
  }));
})();
