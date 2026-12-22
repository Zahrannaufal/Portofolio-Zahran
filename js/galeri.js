// Galeri sertifikat 3D
(() => {
  const data = [
    ["Magang PT Astra Honda Motor, 2025–2026", "Internship at PT Astra Honda Motor, 2025–2026"],
    ["ABB Robotics: Cobot Material Handling GoFa, 2025", "ABB Robotics: GoFa Cobot Material Handling, 2025"],
    ["PLC Omron ke Node-RED, Dentech Corp, 2024", "Omron PLC to Node-RED, Dentech Corp, 2024"],
    ["Data Science Fundamentals, DQLab"],
    ["Python Fundamental for Data Science, DQLab, 2024"],
    ["R Fundamental for Data Science, DQLab, 2024"],
    ["Fundamental SQL Using SELECT Statement, DQLab, 2024"],
    ["Pelatihan Pengolahan Data, Universitas Trisakti, 2024", "Data Processing Training, Universitas Trisakti, 2024"]
  ];
  const q = s => document.querySelector(s), ring = q(".gr"), stage = q(".gs"), zoom = q("#zoom");
  const name = i => data[i][document.documentElement.lang === "en" ? 1 : 0] || data[i][0];
  const front = () => ((pos % 8) + 8) % 8;
  let pos = 0, x0 = null, dx = 0, moved = false;
  const cards = data.map((_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.style.setProperty("--i", i);
    b.innerHTML = `<img src="assets/sertifikat/${i + 1}.webp" alt="" draggable="false">`;
    b.onclick = () => {
      if (moved) return;
      if (i !== front()) return go(i);
      q("#zoom img").src = `assets/sertifikat/${i + 1}.webp`;
      q("#zoom img").alt = name(i);
      q("#zoom p").textContent = name(i);
      zoom.showModal();
    };
    b.onfocus = () => { if (b.matches(":focus-visible")) go(i); };
    ring.append(b);
    return b;
  });
  const turn = extra => ring.style.transform = `translateZ(calc(var(--w) * -1.21 - 24px)) rotateY(${-pos * 45 + extra}deg)`;
  function draw() {
    turn(0);
    cards.forEach((c, i) => { c.classList.toggle("on", i === front()); c.setAttribute("aria-label", name(i)); });
    q("#gcap").textContent = name(front());
  }
  function go(i) { // putar lewat jalur terpendek
    pos += ((i - front() + 12) % 8) - 4;
    stage.scrollLeft = 0;
    draw();
  }
  q("#gprev").onclick = () => { pos--; draw(); };
  q("#gnext").onclick = () => { pos++; draw(); };
  stage.onpointerdown = e => { x0 = e.clientX; dx = 0; moved = false; };
  stage.onpointermove = e => {
    if (x0 === null) return;
    dx = e.clientX - x0;
    if (Math.abs(dx) > 6 && !moved) { moved = true; stage.setPointerCapture(e.pointerId); ring.classList.add("drag"); }
    if (moved) turn(dx * .25);
  };
  stage.onpointerup = stage.onpointercancel = () => {
    if (x0 === null) return;
    x0 = null;
    ring.classList.remove("drag");
    if (moved) { pos -= Math.round(dx * .25 / 45); draw(); }
  };
  new MutationObserver(draw).observe(document.documentElement, { attributeFilter: ["lang"] });
  draw();
})();
