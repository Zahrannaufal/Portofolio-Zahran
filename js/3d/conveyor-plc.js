// Animasi 3D konveyor + simulasi PLC
  var $t = { run: !on.matches, start: 0, stop: 0, es: false, sen: false, push: 0, n: 0, spd: 50 }, ls = kc(Lt("#cell"), { x: 0, y: 1, w: 6.4, h: 3.5, d: 1.2 }, { el: 0.36 }), Fc = () => {
  };
  {
    let t = [], e, n, s, r;
    if (ls) {
      let a = new Ce();
      a.rotation.y = -0.2, ls.s.add(a), e = ua(5.4, 0.9, 0.9), a.add(ut(6.1, 0.14, 3.1, q.floor, 0, -0.07, 0.15, 0.06), e), s = Rc(-2.3, 0, -1), s.scale.setScalar(1.6), a.add(s), r = new We({ color: "#ff3b2f" }), a.add(ut(0.14, 0.75, 0.14, q.paint, -0.2, 1.2, -0.62), ut(0.14, 0.75, 0.14, q.paint, -0.2, 1.2, 0.62));
      let c = new Xt(new Zn(0.014, 0.014, 1.2), r);
      c.rotation.x = Math.PI / 2, c.position.set(-0.2, 1.2, 0), a.add(c), n = new Ce(), n.add(ut(0.55, 0.34, 0.06, q.paint, 0, 0, 0.33), Vt(0.05, 0.8, q.metal, 0, 0, -0.08, "z")), n.position.set(0.75, 1.16, -0.92), a.add(n, ut(0.4, 0.42, 0.7, q.body, 0.75, 1.14, -1.12), ut(0.3, 0.9, 0.3, q.metal, 0.75, 0.46, -1.12));
      let l = ut(0.75, 0.05, 1.05, q.metal, 0.75, 0.62, 0.95);
      l.rotation.x = 0.5, a.add(l);
      for (let h = 0; h < 5; h++) {
        let u = ut(0.4, 0.4, 0.4, h % 2 ? q.paint : q.body, 0, 1.1, 0, 0.04);
        a.add(u), t.push({ m: u, x: -2.5 + h * 1.08, p: 0, hit: h % 2 == 1 });
      }
    }
    let o = "";
    Fc = (a) => {
      $t.es || $t.stop > 0 ? ($t.run = false, $t.start = 0) : $t.start > 0 && ($t.run = true), $t.start -= a, $t.stop -= a, $t.sen = false;
      let c = $t.run ? 0.25 + $t.spd / 100 * 1.5 : 0;
      if ($t.run && ($t.push = Math.max(0, $t.push - a * (1 + $t.spd / 50))), ls) {
        e.move(c * a);
        for (let h of t) if (h.p > 0) {
          $t.run && (h.p += a * (1.1 + $t.spd / 70));
          let u = h.p;
          h.m.position.set(0.75, 1.1 - Math.max(0, u - 0.62) * 0.62, u * 1.25), h.m.rotation.x = u > 0.62 ? 0.5 : 0, h.m.scale.setScalar(u > 1.05 ? Math.max(1e-3, 1 - (u - 1.05) * 5) : 1), u > 1.25 && (h.p = 0, h.x = Math.min(...t.map((d) => d.p ? 9 : d.x)) - 1.08, h.m.rotation.x = 0);
        } else h.x += c * a, h.hit && Math.abs(h.x + 0.2) < 0.2 && ($t.sen = true), h.hit && h.x >= 0.75 && h.x < 1 && (h.p = 0.01, h.x = 0.75, $t.push = 1, $t.n++), h.x > 2.55 && (h.x = Math.min(-2.55, Math.min(...t.map((u) => u.p ? 9 : u.x)) - 1.08)), h.m.position.set(h.x, 1.1, 0), h.m.scale.setScalar(Math.max(1e-3, Math.min(1, (h.x + 2.65) * 4, (2.65 - h.x) * 4)));
        n.position.z = -0.92 + Math.sin(Math.min(1, $t.push) * Math.PI) * 0.5, r.color.set($t.sen ? "#22c55e" : "#ff3b2f"), s.set($t.es ? 2 : $t.run ? 0 : 1);
      }
      let l = [$t.run, $t.start > 0, $t.stop > 0, $t.es, $t.sen, $t.push > 0, $t.n].join();
      l != o && (o = l, jh());
    };
  }
  function Qh() {
    Lt("#es").textContent = $t.es ? Ut(["Lepas E-Stop", "Release E-stop"]) : "E-Stop", jh();
  }
  function jh() {
    let i = $t, t = i.es ? Ut(["Berhenti darurat", "Emergency stop"]) : i.run ? Ut(["Berjalan", "Running"]) : Ut(["Berhenti", "Stopped"]);
    Lt("#plcst").textContent = t, Lt("#plcst").dataset.s = i.es ? "e" : i.run ? "r" : "s", Lt("#cnt").textContent = i.n;
    let e = (l, h, u, d, p, g) => `<g class="${u ? "on" : ""}"><path d="M${l - 9} ${h - 13}v26M${l + 9} ${h - 13}v26${g ? `M${l - 13} ${h + 13}L${l + 13} ${h - 13}` : ""}"/><text x="${l}" y="${h - 21}">${d}</text><text x="${l}" y="${h + 31}" class="a">${p}</text></g>`, n = (l, h) => `<path class="${h ? "on" : ""}" d="${l}"/>`, s = (l, h, u, d, p) => `<g class="${u ? "on" : ""}"><path d="M${l - 9} ${h - 14}a18 18 0 0 0 0 28M${l + 9} ${h - 14}a18 18 0 0 1 0 28"/><text x="${l}" y="${h - 21}">${d}</text><text x="${l}" y="${h + 31}" class="a">${p}</text></g>`, r = i.start > 0 || i.run, o = r && !(i.stop > 0), a = o && !i.es, c = i.run;
    Lt("#lad").innerHTML = n("M12 20V262", 1) + n("M468 20V262", 1) + n("M12 62H81", 1) + e(90, 62, i.start > 0, "Start", "I0.0") + n("M99 62H201", r) + n("M40 62V142H81", 1) + e(90, 142, c, "Motor", "Q0.0") + n("M99 142H140V62", c || r) + e(210, 62, !(i.stop > 0), "Stop", "I0.1", 1) + n("M219 62H301", o) + e(310, 62, !i.es, "E-Stop", "I0.2", 1) + n("M319 62H399", a) + s(410, 62, c, "Motor", "Q0.0") + n("M421 62H468", c) + n("M12 222H81", 1) + e(90, 222, c, "Motor", "Q0.0") + n("M99 222H241", c) + e(250, 222, i.sen, "Sensor", "I0.3") + n("M259 222H399", c && i.sen) + s(410, 222, i.push > 0, Ut(["Pendorong", "Pusher"]), "Q0.1") + n("M421 222H468", i.push > 0);
  }
  Lt("#start").onclick = () => {
    $t.start = 0.35;
  };
  Lt("#stop").onclick = () => {
    $t.stop = 0.35;
  };
  Lt("#es").onclick = () => {
    $t.es = !$t.es, Lt("#es").setAttribute("aria-pressed", $t.es), Qh();
  };
  Lt("#spd").oninput = (i) => {
    $t.spd = +i.target.value, Lt("#spdv").textContent = $t.spd + "%";
  };
