// Penampil 3D proyek
  var Ue = kc(Lt("#model"), { x: 0, y: 1.15, w: 5.6, h: 3.9, d: 1.2 }, { el: 0.34 }), Vh = {}, ue, Os = 0, bi = -0.35, Kn = 0, Si = null, Kh = Lt("#tags");
  function J0() {
    Kh.innerHTML = (ue?.tags || []).map((i) => `<span>${Ut(i[1])}</span>`).join(""), Ue && (Ue.dirty = true);
  }
  function hs(i, t) {
    if ($e = (i + Jn.length) % Jn.length, Ne("#plist button").forEach((e, n) => {
      e.setAttribute("aria-selected", n == $e), e.tabIndex = n == $e ? 0 : -1;
    }), Ue) {
      ue && Ue.s.remove(ue);
      let e = Jn[$e].k;
      ue = Vh[e] || (Vh[e] = Bh[e]()), Ue.s.add(ue), ue.kids || (ue.kids = ue.children.map((n) => [n, n.position.y, n.scale.clone()])), Os = 0, bi = -0.35, Kn = 0, ue.intro = !on.matches, Ue.ext = { x: 0, y: ue.h * 0.42, w: 5.5, h: ue.h + 1.1, d: 1.4 }, Ue.fit();
    }
    $h(), t && Lt("#proyek").scrollIntoView({ behavior: on.matches ? "auto" : "smooth" });
  }
  if (Ue) {
    let i = new C();
    Ue.tick = (e, n) => {
      if (ue) {
        if (Os += n, ue.tick(on.matches ? 2 : Os + 1), ue.intro) {
          let s = true;
          ue.kids.forEach(([r, o, a], c) => {
            let l = Math.max(0, Math.min(1, (Os - c / ue.kids.length * 0.7) / 0.55)), h = 1 - (1 - l) ** 3;
            l < 1 && (s = false), r.scale.copy(a).multiplyScalar(Math.max(1e-3, h));
          }), s && (ue.intro = false);
        }
        Si ? ue.rotation.y = bi : (bi += Kn * n, Kn *= 0.94, !on.matches && Math.abs(Kn) < 0.05 ? ue.rotation.y = bi + Math.sin(Os * 0.35) * 0.22 : ue.rotation.y = bi);
      }
    }, Ue.after = () => {
      if (!ue) return;
      let e = Ue.cv.clientWidth, n = Ue.cv.clientHeight, s = [];
      [...Kh.children].forEach((r, o) => {
        i.set(...ue.tags[o][0]).applyAxisAngle(new C(0, 1, 0), ue.rotation.y).project(Ue.c);
        let a = r.offsetWidth, c = r.offsetHeight, l = Math.max(6 + a / 2, Math.min(e - 6 - a / 2, (i.x + 1) / 2 * e)), h = Math.max(c + 14, (1 - i.y) / 2 * n);
        for (let u of s) Math.abs(u.x - l) < (u.w + a) / 2 + 6 && Math.abs(u.y - h) < c + 4 && (h = u.y + (h < u.y ? -1 : 1) * (c + 6));
        s.push({ x: l, y: h, w: a }), r.style.transform = `translate(${l - a / 2}px,${h - c - 8}px)`, r.style.opacity = ue.intro ? 0 : 1;
      });
    };
    let t = Ue.cv;
    t.addEventListener("pointerdown", (e) => {
      Si = { x: e.clientX, t: e.timeStamp }, bi = ue.rotation.y, t.setPointerCapture(e.pointerId);
    }), t.addEventListener("pointermove", (e) => {
      if (!Si) return;
      let n = (e.clientX - Si.x) * 9e-3;
      bi += n, Kn = n / Math.max(8e-3, (e.timeStamp - Si.t) / 1e3), Si = { x: e.clientX, t: e.timeStamp }, Ue.dirty = true;
    });
    for (let e of ["pointerup", "pointercancel"]) t.addEventListener(e, () => {
      Si = null, Kn = Math.max(-4, Math.min(4, Kn)), on.matches && (Kn = 0);
    });
  }
  Lt("#plist").addEventListener("click", (i) => {
    let t = i.target.closest("[data-p]");
    t && hs(+t.dataset.p);
  });
  Lt("#plist").addEventListener("keydown", (i) => {
    let t = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[i.key];
    t && (i.preventDefault(), hs($e + t), Lt("#tab" + $e).focus());
  });
  Lt("#prev").onclick = () => hs($e - 1);
  Lt("#next").onclick = () => hs($e + 1);
