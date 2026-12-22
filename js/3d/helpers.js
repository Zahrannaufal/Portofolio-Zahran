// Pencahayaan, material, dan bentuk dasar 3D
  var la = class extends es {
    constructor() {
      super();
      let t = new sn();
      t.deleteAttribute("uv");
      let e = new fn({ side: Re }), n = new fn(), s = new ia(16777215, 900, 28, 2);
      s.position.set(0.418, 16.199, 0.3), this.add(s);
      let r = new Xt(t, e);
      r.position.set(-0.757, 13.219, 0.717), r.scale.set(31.713, 28.305, 28.591), this.add(r);
      let o = new Xt(t, n);
      o.position.set(-10.906, 2.009, 1.846), o.rotation.set(0, -0.195, 0), o.scale.set(2.328, 7.905, 4.651), this.add(o);
      let a = new Xt(t, n);
      a.position.set(-5.607, -0.754, -0.758), a.rotation.set(0, 0.994, 0), a.scale.set(1.97, 1.534, 3.955), this.add(a);
      let c = new Xt(t, n);
      c.position.set(6.167, 0.857, 7.803), c.rotation.set(0, 0.561, 0), c.scale.set(3.927, 6.285, 3.687), this.add(c);
      let l = new Xt(t, n);
      l.position.set(-2.017, 0.018, 6.124), l.rotation.set(0, 0.333, 0), l.scale.set(2.002, 4.566, 2.064), this.add(l);
      let h = new Xt(t, n);
      h.position.set(2.291, -0.756, -2.621), h.rotation.set(0, -0.286, 0), h.scale.set(1.546, 1.552, 1.496), this.add(h);
      let u = new Xt(t, n);
      u.position.set(-2.193, -0.369, -5.547), u.rotation.set(0, 0.516, 0), u.scale.set(3.875, 3.487, 2.986), this.add(u);
      let d = new Xt(t, os(50));
      d.position.set(-16.116, 14.37, 8.208), d.scale.set(0.1, 2.428, 2.739), this.add(d);
      let p = new Xt(t, os(50));
      p.position.set(-16.109, 18.021, -8.207), p.scale.set(0.1, 2.425, 2.751), this.add(p);
      let g = new Xt(t, os(17));
      g.position.set(14.904, 12.198, -1.832), g.scale.set(0.15, 4.265, 6.331), this.add(g);
      let _ = new Xt(t, os(43));
      _.position.set(-0.462, 8.89, 14.52), _.scale.set(4.38, 5.441, 0.088), this.add(_);
      let m = new Xt(t, os(20));
      m.position.set(3.235, 11.486, -12.541), m.scale.set(2.5, 2, 0.1), this.add(m);
      let f = new Xt(t, os(100));
      f.position.set(0, 20, 0), f.scale.set(1, 0.1, 1), this.add(f);
    }
    dispose() {
      let t = /* @__PURE__ */ new Set();
      this.traverse((e) => {
        e.isMesh && (t.add(e.geometry), t.add(e.material));
      });
      for (let e of t) e.dispose();
    }
  };
  function os(i) {
    let t = new We();
    return t.color.setScalar(i), t;
  }
  var Ns = new C();
  function qe(i, t, e, n, s, r) {
    let o = 2 * Math.PI * s / 4, a = Math.max(r - 2 * s, 0), c = Math.PI / 4;
    Ns.copy(t), Ns[n] = 0, Ns.normalize();
    let l = 0.5 * o / (o + a), h = 1 - Ns.angleTo(i) / c;
    return Math.sign(Ns[e]) === 1 ? h * l : a / (o + a) + l + l * (1 - h);
  }
  var ha = class extends sn {
    constructor(t = 1, e = 1, n = 1, s = 2, r = 0.1) {
      if (s = s * 2 + 1, r = Math.min(t / 2, e / 2, n / 2, r), super(1, 1, 1, s, s, s), s === 1) return;
      let o = this.toNonIndexed();
      this.index = null, this.attributes.position = o.attributes.position, this.attributes.normal = o.attributes.normal, this.attributes.uv = o.attributes.uv;
      let a = new C(), c = new C(), l = new C(t, e, n).divideScalar(2).subScalar(r), h = this.attributes.position.array, u = this.attributes.normal.array, d = this.attributes.uv.array, p = h.length / 6, g = new C(), _ = 0.5 / s;
      for (let m = 0, f = 0; m < h.length; m += 3, f += 2) switch (a.fromArray(h, m), c.copy(a), c.x -= Math.sign(c.x) * _, c.y -= Math.sign(c.y) * _, c.z -= Math.sign(c.z) * _, c.normalize(), h[m + 0] = l.x * Math.sign(a.x) + c.x * r, h[m + 1] = l.y * Math.sign(a.y) + c.y * r, h[m + 2] = l.z * Math.sign(a.z) + c.z * r, u[m + 0] = c.x, u[m + 1] = c.y, u[m + 2] = c.z, Math.floor(m / p)) {
        case 0:
          g.set(1, 0, 0), d[f + 0] = qe(g, c, "z", "y", r, n), d[f + 1] = 1 - qe(g, c, "y", "z", r, e);
          break;
        case 1:
          g.set(-1, 0, 0), d[f + 0] = 1 - qe(g, c, "z", "y", r, n), d[f + 1] = 1 - qe(g, c, "y", "z", r, e);
          break;
        case 2:
          g.set(0, 1, 0), d[f + 0] = 1 - qe(g, c, "x", "z", r, t), d[f + 1] = qe(g, c, "z", "x", r, n);
          break;
        case 3:
          g.set(0, -1, 0), d[f + 0] = 1 - qe(g, c, "x", "z", r, t), d[f + 1] = 1 - qe(g, c, "z", "x", r, n);
          break;
        case 4:
          g.set(0, 0, 1), d[f + 0] = 1 - qe(g, c, "x", "y", r, t), d[f + 1] = 1 - qe(g, c, "y", "x", r, e);
          break;
        case 5:
          g.set(0, 0, -1), d[f + 0] = qe(g, c, "x", "y", r, t), d[f + 1] = 1 - qe(g, c, "y", "x", r, e);
          break;
      }
    }
  };
  var be = (i, t = 0.5, e = 0, n = {}) => new fn({ color: i, roughness: t, metalness: e, ...n }), q = { paint: be("#f7b500", 0.38), body: be("#f1f2f0", 0.36), dark: be("#23262a", 0.5, 0.2), metal: be("#aeb5ba", 0.28, 0.85), rubber: be("#33373b", 0.9), white: be("#fbfaf5", 0.7), grass: be("#7fa650", 0.95), wood: be("#b98a55", 0.85), beak: be("#ef8a1d", 0.6), water: be("#2f8fdc", 0.2, 0.1), hot: be("#e0492f", 0.4), glass: be("#1b2b38", 0.1, 0.4), soil: be("#5a4030", 1), green: be("#2fa84f", 0.5), red: be("#d8342a", 0.5), beam: new We({ color: "#ff5a36", transparent: true, opacity: 0.17, depthWrite: false, side: tn }), line: new Rs({ color: "#e5341f" }), floor: be("#d5d8da", 0.9) }, cs = (i, t = 0, e = 0, n = 0) => (i.position.set(t, e, n), i.castShadow = i.receiveShadow = true, i), ut = (i, t, e, n, s, r, o, a = 0.035) => cs(new Xt(new ha(i, t, e, 2, Math.min(a, i / 2.1, t / 2.1, e / 2.1)), n), s, r, o), Vt = (i, t, e, n, s, r, o = "y", a = i, c = 36) => {
    let l = cs(new Xt(new Zn(a, i, t, c), e), n, s, r);
    return o == "x" && (l.rotation.z = Math.PI / 2), o == "z" && (l.rotation.x = Math.PI / 2), l;
  }, yi = (i, t, e, n, s, r = 1, o = 1, a = 1) => {
    let c = cs(new Xt(new Kr(i, 28, 20), t), e, n, s);
    return c.scale.set(r, o, a), c;
  }, H0 = (i, t, e) => cs(new Xt(new is(new pi(i.map((n) => new C(...n)), false, "catmullrom", 0.05), 90, t, 14), e)), Fh = (i, t, e) => new kr(new $r(new sn(i, t, e)), q.line), ge = (...i) => {
    let t = new Ce();
    return i.length && t.add(...i), t;
  }, Cc = (i, t, e, n, s) => {
    let r = new Xt(new Yr(i, t, 4, 1, true), q.beam);
    return r.position.set(e, n, s), r;
  };
  function Fs(i, t, e, n = 256) {
    let s = document.createElement("canvas");
    s.width = n, s.height = Math.round(n * t / i);
    let r = new fi(s);
    r.colorSpace = Me, r.anisotropy = 8;
    let o = new Xt(new $n(i, t), new We({ map: r, toneMapped: false }));
    return o.redraw = (...a) => {
      e(s.getContext("2d"), s.width, s.height, ...a), r.needsUpdate = true;
    }, o.redraw(), o;
  }
  function ua(i, t = 0.8, e = 0.8) {
    let n = ge(), s = [];
    n.add(ut(i, 0.2, t, q.dark, 0, e - 0.12, 0));
    for (let a of [-t / 2 - 0.04, t / 2 + 0.04]) n.add(ut(i + 0.1, 0.16, 0.07, q.body, 0, e - 0.1, a));
    for (let a of [-i / 2 + 0.25, i / 2 - 0.25]) for (let c of [-t / 2, t / 2]) n.add(ut(0.1, e - 0.15, 0.1, q.metal, a, (e - 0.15) / 2, c));
    let r = Math.round(i / 0.22);
    for (let a = 0; a < r; a++) {
      let c = ut(0.025, 0.02, t - 0.04, q.metal, 0, e - 0.015, 0, 5e-3);
      c.castShadow = false, s.push(c), n.add(c);
    }
    let o = 0;
    return n.move = (a) => {
      o = (o + a) % i, s.forEach((c, l) => c.position.x = (l * i / r + o) % i - i / 2);
    }, n.move(0), n;
  }
  function Rc(i, t, e) {
    let n = ge(Vt(0.05, 0.5, q.metal, 0, 0.25, 0)), s = ["#2fd35f", "#ffb300", "#ff3b2f"].map((r, o) => {
      let a = be(r, 0.3, 0, { emissive: r, emissiveIntensity: 0.05 });
      return n.add(Vt(0.12, 0.17, a, 0, 0.58 + o * 0.18, 0)), a;
    });
    return n.add(Vt(0.12, 0.05, q.dark, 0, 1.05, 0)), n.position.set(i, t, e), n.set = (r) => s.forEach((o, a) => o.emissiveIntensity = r == a ? 1.5 : 0.04), n;
  }
  var Oh = (i, t, e) => {
    let n = ge(ut(0.34, 0.24, 0.3, q.body, 0, 0, 0), Vt(0.09, 0.12, q.dark, 0, -0.14, 0));
    return n.position.set(i, t, e), n;
  }, vi = (i, t, e = q.floor) => ut(i, 0.14, t, e, 0, -0.07, 0, 0.06);
  function G0(i = 1) {
    let t = ge(yi(0.26, q.white, 0, 0.3, 0, 1.35, 0.9, 1), yi(0.15, q.white, 0.32, 0.62, 0), Vt(0.085, 0.3, q.white, 0.27, 0.46, 0), ut(0.17, 0.05, 0.13, q.beak, 0.49, 0.6, 0, 0.02), yi(0.024, q.dark, 0.42, 0.67, 0.1), yi(0.024, q.dark, 0.42, 0.67, -0.1), yi(0.13, q.white, -0.36, 0.42, 0, 1.1, 0.6, 0.7), Vt(0.025, 0.14, q.beak, 0, 0.06, 0.1), Vt(0.025, 0.14, q.beak, 0, 0.06, -0.1));
    return t.scale.setScalar(i), t;
  }
