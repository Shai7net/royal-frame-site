(() => {
  const demo = document.querySelector(".message-demo");
  if (!demo) return;
  const play = demo.querySelector(".demo-play");
  const next = demo.querySelector(".demo-next");
  const status = demo.querySelector(".demo-status");
  const steps = [...demo.querySelectorAll(".demo-steps li")];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const labels = [
    ["כותבים הודעה בטלפון", "Write a message on your phone"],
    ["ההודעה בדרך למסך", "Your message is on its way"],
    ["מגילה חדשה מחכה על המסך", "A new scroll arrives on the screen"],
    ["פותחים וקוראים", "Open it and read"],
    ["אישור הקריאה חוזר לטלפון", "The read receipt returns to your phone"],
    ["המסך חוזר לתמונות שלכם", "Your photos take the screen again"]
  ];
  let step = 0, running = false, timer, visible = false, started = false;
  const durations = [1800, 2300, 2400, 3400, 2300, 1600];
  const lang = () => document.documentElement.lang === "he" ? 0 : 1;
  function render() {
    demo.dataset.step = step;
    demo.dataset.running = running;
    steps.forEach((item,i) => {
      if (i === step) item.setAttribute("aria-current","step");
      else item.removeAttribute("aria-current");
    });
    status.textContent = labels[step][lang()];
    play.textContent = (running ? ["השהיה","Pause"] : step === 5 ? ["צפייה שוב","Replay"] : ["הפעלת ההדגמה","Play demo"])[lang()];
    next.textContent = (step === 5 ? ["חזרה להתחלה","Back to start"] : ["לשלב הבא","Next step"])[lang()];
  }
  function schedule() {
    clearTimeout(timer);
    if (!running || !visible || document.hidden) return;
    timer = setTimeout(() => {
      if (step === 5) running = false;
      else step++;
      render();
      schedule();
    }, durations[step]);
  }
  function pause() { running = false; clearTimeout(timer); render(); }
  play.addEventListener("click", () => {
    started = true;
    if (running) { pause(); return; }
    if (step === 5) step = 0;
    running = true;
    render();
    schedule();
  });
  next.addEventListener("click", () => {
    started = true;
    step = (step + 1) % labels.length;
    pause();
  });
  // Auto-play once when visible. Reduced motion starts with manual steps.
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible && !started) {
      started = true;
      running = !reduced.matches;
      render();
    }
    schedule();
  }, { threshold: .35 }).observe(demo);
  reduced.addEventListener("change", () => { if (reduced.matches) pause(); });
  document.addEventListener("visibilitychange", schedule);
  new MutationObserver(render).observe(document.documentElement, {attributes:true,attributeFilter:["lang"]});
  demo.querySelector(".demo-controls").hidden = false;
  render();
})();
