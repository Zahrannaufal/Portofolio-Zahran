// Animasi 3D lengan robot + kartu nama
  var Bs = (i) => getComputedStyle(Pn).getPropertyValue(i).trim(), Ye = kc(Lt("#robot"), { x: 0.72, y: 2.3, w: 5, h: 5, d: 0.9 }, { ground: 0, el: 0.07, shade: 0.26 }), Mi, Jh = q.body.clone();
  if (Ye) {
    let A = function(tt) {
      return tt.R.capabilities.getMaxAnisotropy();
    }, i = Jh, t = new Ce();
    t.position.set(2.05, 0, 0), Ye.s.add(t);
    let e = (tt, yt, rt, z = 0.42, j = 0.95) => {
      let ft = new Ce();
      return ft.position.set(tt, yt, rt), ft.add(Vt(z, j, i, 0, 0, 0, "z"), Vt(z * 0.8, j + 0.07, q.dark, 0, 0, 0, "z"), Vt(z * 0.6, j + 0.11, i, 0, 0, 0, "z")), ft;
    }, n = (() => {
      let tt = document.createElement("canvas");
      tt.width = 1024, tt.height = 32;
      let yt = tt.getContext("2d");
      yt.fillStyle = "#fff", yt.fillRect(0, 0, 1024, 32), yt.fillStyle = "#1b1d20";
      for (let z = -1; z < 33; z++) yt.beginPath(), yt.moveTo(z * 32, 32), yt.lineTo(z * 32 + 16, 32), yt.lineTo(z * 32 + 32, 0), yt.lineTo(z * 32 + 16, 0), yt.fill();
      let rt = new fi(tt);
      return rt.colorSpace = Me, rt.wrapS = Es, rt.repeat.x = 3, rt;
    })(), s = Vt(1.02, 0.12, q.dark, 0, 0.06, 0, "y", 1.02, 72), r = new Xt(new Zn(1.03, 1.03, 0.1, 96, 1, true), new fn({ map: n, roughness: 0.6 }));
    r.position.y = 0.07, t.add(s, r, Vt(0.62, 0.3, i, 0, 0.27, 0, "y", 0.52), Vt(0.5, 0.1, q.dark, 0, 0.46, 0));
    let o = new Ce();
    t.add(o), o.add(Vt(0.46, 0.62, i, 0, 0.8, 0));
    let a = 2.35, c = 2.25, l = e(0, 1.2, 0.05, 0.47, 1.05), h = e(0, a, 0, 0.4, 0.9), u = e(0, c, 0, 0.29, 0.66);
    o.add(l);
    let d = (tt, yt, rt, z) => Vt(tt, rt, i, 0, rt / 2, z, "y", yt);
    l.add(d(0.34, 0.29, a, 0.1), h), h.add(d(0.27, 0.21, c, -0.05), u);
    let p = (tt, yt, rt) => {
      let z = Vt(rt, 0.03, q.paint, 0, 0, yt, "z");
      tt.add(z);
    };
    p(l, 0.62, 0.19), p(h, 0.53, 0.16), p(u, 0.41, 0.1);
    let g = new Ce();
    u.add(g), g.add(Vt(0.2, 0.42, i, 0, 0.32, 0), Vt(0.22, 0.07, q.paint, 0, 0.52, 0), ut(0.78, 0.2, 0.32, q.dark, 0, 0.66, 0));
    for (let tt of [-0.27, 0.27]) g.add(ut(0.13, 0.36, 0.1, q.metal, tt, 0.86, 0.085, 0.02), ut(0.13, 0.36, 0.1, q.metal, tt, 0.86, -0.085, 0.02));
    Mi = new Ce(), Mi.position.y = 2.06, Mi.rotation.z = Math.PI, g.add(Mi);
    let _ = 1.72, m = 2.42, f = new ns(), E = 0.12, S = _ / 2, x = m / 2;
    f.moveTo(-S + E, -x), f.lineTo(S - E, -x), f.absarc(S - E, -x + E, E, -Math.PI / 2, 0), f.lineTo(S, x - E), f.absarc(S - E, x - E, E, 0, Math.PI / 2), f.lineTo(-S + E, x), f.absarc(-S + E, x - E, E, Math.PI / 2, Math.PI), f.lineTo(-S, -x + E), f.absarc(-S + E, -x + E, E, Math.PI, Math.PI * 1.5);
    let N = (tt, yt) => {
      let rt = document.createElement("canvas");
      rt.width = 860, rt.height = 1210;
      let z = new fi(rt);
      z.colorSpace = Me, z.anisotropy = A(Ye);
      let j = new Jr(f, 12), ft = j.attributes.position, it = j.attributes.uv;
      for (let Nt = 0; Nt < ft.count; Nt++) it.setXY(Nt, (ft.getX(Nt) + S) / _, (ft.getY(Nt) + x) / m);
      let Tt = new Xt(j, new fn({ map: z, roughness: 0.42, envMapIntensity: 0.35 }));
      return Tt.position.z = tt, yt && (Tt.rotation.y = Math.PI), Mi.add(Tt), { c: rt, t: z };
    }, I = new Xt(new Zr(f, { depth: 0.04, bevelEnabled: false, curveSegments: 12 }), q.white);
    I.position.z = -0.02, I.castShadow = true, Mi.add(I);
    let P = N(0.0215), b = N(-0.0215, true), y = new Image(), R = new Image(), G = () => {
      let tt = Bs("--card"), yt = Bs("--on-card"), rt = P.c.getContext("2d");
      if (rt.fillStyle = "#fff", rt.fillRect(0, 0, 860, 1210), rt.fillStyle = tt, rt.fillRect(0, 0, 860, 905), rt.fillStyle = "#17191b", rt.fillRect(0, 0, 860, 128), y.complete && y.naturalWidth) {
        let z = y.naturalWidth * 742 / 860;
        rt.drawImage(y, 0, 0, y.naturalWidth, z, 0, 163, 860, 742);
      }
      rt.fillStyle = "#17191b", rt.font = '800 74px "Saira Variable",sans-serif', rt.fillText("Zahran Naufal A.", 48, 1010, 764), rt.font = '500 44px "Hanken Grotesk Variable",sans-serif', rt.fillText(Ut(["Mekatronika, Politeknik Astra", "Mechatronics, Politeknik Astra"]), 48, 1078, 764), rt.fillStyle = tt, rt.fillRect(48, 1122, 764, 26), P.t.needsUpdate = true, rt = b.c.getContext("2d"), rt.fillStyle = tt, rt.fillRect(0, 0, 860, 1210), rt.fillStyle = "#17191b", rt.fillRect(0, 0, 860, 128), rt.fillStyle = "#fff", rt.fillRect(130, 230, 600, 600), R.complete && R.naturalWidth && rt.drawImage(R, 160, 260, 540, 540), rt.fillStyle = yt, rt.textAlign = "center", rt.font = '800 72px "Saira Variable",sans-serif', rt.fillText("LinkedIn", 430, 940), rt.font = '500 42px "Hanken Grotesk Variable",sans-serif', rt.fillText(Ut(["Pindai untuk membuka profil", "Scan to open the profile"]), 430, 1010, 760), rt.textAlign = "left", b.t.needsUpdate = true, Ye.dirty = true;
    };
    y.onload = R.onload = G, y.src = qh, R.src = "assets/images/qr.svg", document.fonts.ready.then(G), Ye.paint = G;
    let O = 0, V = 0, Z = 0, H = 0, nt = 0, W = 0;
    Ye.flip = () => {
      V += Math.PI, on.matches && (O = V), Ye.dirty = true;
    }, addEventListener("pointermove", (tt) => {
      tt.pointerType == "mouse" && (nt = tt.clientX / innerWidth * 2 - 1, W = tt.clientY / innerHeight * 2 - 1);
    }, { passive: true });
    let lt = (tt, yt, rt, z) => {
      let j = tt - 2.05, ft = yt - 1.2, it = Math.min(Math.hypot(j, ft), a + c - 0.02), Tt = Math.atan2(-j, ft), Nt = Math.acos((a * a + it * it - c * c) / (2 * a * it)), Ft = Math.acos((a * a + c * c - it * it) / (2 * a * c));
      l.rotation.z = Tt - Nt, h.rotation.z = Math.PI - Ft, u.rotation.z = Math.PI - (Tt - Nt) - (Math.PI - Ft) + z, o.rotation.y = rt;
    }, gt = (tt) => 1 - (1 - tt) ** 4;
    Ye.tick = (tt, yt) => {
      let rt = on.matches ? 1 : gt(Math.min(1, tt / 2.6)), z = Math.min(1, scrollY / Math.max(500, innerHeight));
      Z += (nt - Z) * Math.min(1, yt * 4), H += (W - H) * Math.min(1, yt * 4), O += (V - O) * Math.min(1, yt * 5);
      let j = Rn.lerp(2.9, -0.28, rt) + Z * 0.12, ft = Rn.lerp(3.2, 4.02, rt) + Math.sin(tt * 0.9) * 0.045 * rt - H * 0.08 - z * 0.25;
      lt(j, ft, (1 - rt) * -1.5 + Z * 0.06, Math.sin(tt * 1.1) * 0.012 + (1 - rt) * 0.35), g.rotation.y = O + (on.matches ? -0.16 : -0.1 - Z * 0.38 + Math.sin(tt * 0.6) * 0.09) + (1 - rt) * 3.1, Mi.rotation.x = H * 0.07;
    }, Lt("#robot").addEventListener("click", () => Ye.flip()), Lt("#flip").addEventListener("click", () => Ye.flip());
  }
