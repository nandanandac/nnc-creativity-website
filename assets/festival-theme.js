/* NNC Creativity — automatic Indian festival themes.
   Uses Asia/Kolkata dates. Test any theme with ?theme=diwali.
   On ordinary days the script exits without changing the page. */
(function () {
  "use strict";

  const T = {
    normal: ["Welcome", "Your everyday website look.", "", "", "", "", [], ""],
    sankranti: ["Happy Makar Sankranti", "Kites are up and the sun is out.", "#fff3b0", "#3d2a00", "#b84a00", "#ffc400", ["🪁", "☀️"], "rise"],
    republic: ["Happy Republic Day", "Celebrating our Constitution.", "#fffaf2", "#0b1f66", "#0d6b0a", "#ff9933", ["🟠", "⚪", "🟢"], "fall"],
    shivaratri: ["Happy Maha Shivaratri", "A calm night of devotion.", "#0c1445", "#e3e9ff", "#9bb0ff", "#c7d2ff", ["🔱", "✦", "🌙"], "rise"],
    holi: ["Happy Holi", "May your year be full of colour.", "#fff0f8", "#33104a", "#c4007a", "#ffd23f", ["🔴", "🟣", "🟡", "🔵", "🟢"], "burst"],
    ugadi: ["Happy Ugadi", "A fresh start for the new year.", "#f1fadc", "#1f3b12", "#2f7a1f", "#ffca3a", ["🥭", "🌿", "🌼"], "fall"],
    eid: ["Eid Mubarak", "Wishing you peace and joy.", "#062e2b", "#eafff7", "#e9c46a", "#e9c46a", ["🌙", "⭐", "✦"], "rise"],
    independence: ["Happy Independence Day", "Jai Hind!", "#fffaf2", "#0b1f66", "#b85400", "#46b33c", ["🇮🇳", "🟠", "🟢"], "rise"],
    ganesh: ["Ganpati Bappa Morya", "Happy Ganesh Chaturthi.", "#fff0db", "#4a1800", "#c2410c", "#ffb703", ["🌺", "🌼", "🪷"], "fall"],
    dussehra: ["Happy Dussehra", "Good wins over evil.", "#3b0709", "#fff1cc", "#ffcc4d", "#ffcc4d", ["🏹", "✨", "🌼"], "burst"],
    diwali: ["Happy Diwali", "Light, sweets and good fortune.", "#1b0b33", "#ffeec2", "#ffbe3d", "#ffbe3d", ["🪔", "✨", "🎆"], "burst"],
    christmas: ["Merry Christmas", "Warm wishes and bright lights.", "#0d3b2a", "#fff6f0", "#ff6b6b", "#ffd166", ["❄️", "🎄", "⭐"], "fall"],
    newyear: ["Happy New Year", "Here's to a wonderful year ahead.", "#101433", "#f4f1ff", "#f5c76b", "#f5c76b", ["🎉", "✨", "🎊"], "burst"]
  };

  // [theme, first day, last day] — India calendar dates (Asia/Kolkata).
  const CAL = [
    ["christmas", "2026-12-23", "2026-12-26"], ["newyear", "2026-12-31", "2027-01-02"],
    ["sankranti", "2027-01-13", "2027-01-15"], ["republic", "2027-01-25", "2027-01-26"],
    ["shivaratri", "2027-03-05", "2027-03-06"], ["eid", "2027-03-09", "2027-03-11"],
    ["holi", "2027-03-21", "2027-03-23"], ["ugadi", "2027-04-06", "2027-04-07"],
    ["eid", "2027-05-16", "2027-05-17"], ["independence", "2027-08-13", "2027-08-15"],
    ["ganesh", "2027-09-03", "2027-09-06"], ["dussehra", "2027-10-08", "2027-10-09"],
    ["diwali", "2027-10-27", "2027-10-30"], ["christmas", "2027-12-23", "2027-12-26"],
    ["newyear", "2027-12-31", "2028-01-02"]
  ];

  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(new Date());
  const requested = new URLSearchParams(location.search).get("theme");
  const key = Object.prototype.hasOwnProperty.call(T, requested)
    ? requested
    : (CAL.find(function (entry) { return today >= entry[1] && today <= entry[2]; }) || ["normal"])[0];

  if (key === "normal") return;

  const theme = T[key];
  const title = theme[0], message = theme[1], bg = theme[2], ink = theme[3];
  const main = theme[4], accent = theme[5], symbols = theme[6], movement = theme[7];

  // Match the existing full-page festival palette stylesheet.
  const festivalKey = {
    sankranti: "sankranti", republic: "republic-day", shivaratri: "shivaratri",
    holi: "holi", ugadi: "ugadi", eid: "eid", independence: "independence-day",
    ganesh: "ganesh-chaturthi", dussehra: "dussehra", diwali: "diwali",
    christmas: "christmas", newyear: "new-year"
  }[key] || key;
  document.documentElement.setAttribute("data-festival", festivalKey);

  const css = document.createElement("style");
  css.id = "nnc-festival-inline-style";
  css.textContent = `
    :root[data-festival] {
      --ink: ${bg}; --paper: ${ink}; --bg: ${bg}; --text: ${ink};
      --muted: color-mix(in srgb, ${ink} 76%, ${bg});
      --ink2: color-mix(in srgb, ${bg} 88%, ${ink});
      --ink3: color-mix(in srgb, ${bg} 70%, ${ink});
      --panel: color-mix(in srgb, ${bg} 90%, ${ink});
      --c: ${main}; --cyan: ${main}; --m: ${accent}; --pink: ${accent};
      --y: ${accent}; --yellow: ${accent};
    }
    :root[data-festival] body { background: ${bg} !important; color: ${ink} !important; }
    :root[data-festival] h1, :root[data-festival] h2, :root[data-festival] h3 { color: ${main} !important; }
    :root[data-festival] .btn:not(.alt), :root[data-festival] .quote,
    :root[data-festival] .b-y, :root[data-festival] .step i {
      color: #111827 !important;
    }
    :root[data-festival] .band { color: #111827 !important; }
    :root[data-festival] .svc small { color: ${main} !important; }
    :root[data-festival] p, :root[data-festival] li, :root[data-festival] label,
    :root[data-festival] .sub, :root[data-festival] .facts,
    :root[data-festival] .svc p, :root[data-festival] .step p,
    :root[data-festival] .finder p, :root[data-festival] .plan p {
      color: var(--muted) !important;
    }
    :root[data-festival] .svc, :root[data-festival] .step,
    :root[data-festival] .plan, :root[data-festival] .studio,
    :root[data-festival] .finder, :root[data-festival] .card {
      background-color: var(--panel);
      color: ${ink};
    }
    #fest-bar {
      position: fixed; z-index: 10010; top: 76px; right: 16px;
      display: flex; align-items: center; gap: 10px;
      max-width: min(390px, calc(100vw - 32px));
      padding: 10px 12px; border: 1px solid ${accent};
      border-top: 4px solid ${accent}; border-radius: 14px;
      background: ${bg}; color: ${ink};
      box-shadow: 0 12px 34px rgba(0,0,0,.28);
      font: 600 13px/1.4 system-ui, sans-serif;
    }
    #fest-bar button {
      flex: none; margin: 0; padding: 7px 10px; border: 1px solid currentColor;
      border-radius: 99px; background: transparent; color: inherit;
      font: 600 11px/1.2 system-ui, sans-serif; cursor: pointer;
    }
    #fest-sky {
      position: fixed; inset: 0; width: 100%; height: 100%;
      pointer-events: none; z-index: 9999;
    }
    @media (max-width: 600px) {
      #fest-bar { top: 68px; right: 10px; max-width: calc(100vw - 20px); padding: 8px 9px; gap: 7px; font-size: 11px; }
      #fest-bar button { padding: 6px 8px; font-size: 10px; }
    }
    @media (prefers-reduced-motion: reduce) { #fest-sky { display: none; } }
  `;
  document.head.appendChild(css);

  const bar = document.createElement("div");
  bar.id = "fest-bar";
  bar.setAttribute("role", "status");
  bar.setAttribute("aria-live", "polite");
  bar.append(document.createTextNode(symbols[0] + " " + title + " — " + message + " "));

  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", "Stop festival animation");
  bar.appendChild(button);
  document.body.prepend(bar);

  const canvas = document.createElement("canvas");
  canvas.id = "fest-sky";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let running = !reducedMotion, frame = 0;

  const particles = Array.from({ length: 28 }, function (_, i) {
    return {
      symbol: symbols[i % symbols.length], x: Math.random(), y: Math.random(),
      speed: .4 + Math.random(), size: 14 + Math.random() * 16, phase: Math.random() * 6
    };
  });

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(window.innerWidth * ratio);
    canvas.height = Math.round(window.innerHeight * ratio);
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function draw(time) {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach(function (particle) {
      const step = (time / 14000 * particle.speed + particle.y) % 1;
      let px = particle.x * window.innerWidth + Math.sin(time / 900 + particle.phase) * 25;
      let py;
      if (movement === "fall") py = step * window.innerHeight;
      else if (movement === "rise") py = (1 - step) * window.innerHeight;
      else {
        px += Math.cos(particle.phase * 3) * step * 90;
        py = particle.y * window.innerHeight + Math.sin(particle.phase * 3) * step * 90;
      }
      ctx.globalAlpha = movement === "burst" ? 1 - step : .8;
      ctx.font = particle.size + "px serif";
      ctx.fillText(particle.symbol, px, py);
    });
    frame = window.requestAnimationFrame(draw);
  }

  function updateAnimation() {
    window.cancelAnimationFrame(frame);
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    button.textContent = running ? "Stop animation" : "Play animation";
    button.setAttribute("aria-label", running ? "Stop festival animation" : "Play festival animation");
    if (running) frame = window.requestAnimationFrame(draw);
  }

  button.addEventListener("click", function () {
    running = !running;
    updateAnimation();
  });
  window.addEventListener("resize", resize, { passive: true });
  resize();
  updateAnimation();
})();