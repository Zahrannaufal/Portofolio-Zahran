// Model & animasi 3D proyek: tofu
Object.assign(Bh, {
  tofu() {
    let i = ge(vi(4.8, 2.6)), t = ua(2.7, 0.8, 0.8);
    t.position.set(0.85, 0, 0.2), i.add(t), i.add(Vt(0.72, 1.25, q.metal, -1.45, 1.05, 0), Vt(0.75, 0.08, q.body, -1.45, 1.7, 0), Vt(0.3, 0.35, q.metal, -1.45, 0.32, 0, "y", 0.7));
    for (let a of [0.6, 2.2, 4, 5.5]) i.add(Vt(0.05, 0.8, q.dark, -1.45 + Math.cos(a) * 0.62, 0.4, Math.sin(a) * 0.62));
    i.add(ut(0.3, 0.42, 0.3, q.paint, -1.45, 2, 0));
    let e = Vt(0.09, 0.14, q.dark, -1.45, 1.79, 0);
    i.add(e), i.add(H0([[-0.8, 1.3, 0], [-0.45, 1.3, 0], [-0.45, 1.6, 0.1], [-0.2, 1.6, 0.2], [-0.2, 1.15, 0.2]], 0.07, q.metal)), i.add(ut(0.09, 1.75, 0.09, q.dark, 0.95, 0.9, -0.42), ut(0.09, 1.75, 0.09, q.dark, 0.95, 0.9, 0.82), ut(0.4, 0.2, 1.35, q.paint, 0.95, 1.82, 0.2));
    let n = ge(ut(0.5, 0.1, 0.6, q.metal, 0, 0, 0), Vt(0.06, 0.6, q.metal, 0, 0.35, 0));
    i.add(n);
    let s = [0, 1, 2, 3].map(() => {
      let a = ut(0.36, 0.24, 0.5, q.white, 0, 0.93, 0.2, 0.04);
      return i.add(a), a;
    }), r = Rc(2.1, 0, -0.85);
    r.scale.setScalar(1.15), i.add(r, ut(0.5, 0.9, 0.3, q.body, 1.5, 0.45, -1));
    let o = Fs(0.62, 0.42, (a, c, l) => {
      a.fillStyle = "#e9eef0", a.fillRect(0, 0, c, l), a.fillStyle = "#1c4e6b", a.fillRect(0, 0, c, 34), a.fillStyle = "#fff", a.font = "bold 24px sans-serif", a.fillText("HMI", 12, 26), a.fillStyle = "#2fa84f", a.fillRect(20, 60, 60, 90), a.fillStyle = "#8fa0a8", a.fillRect(100, 60, 60, 90), a.fillStyle = "#ef8a1d", a.fillRect(180, 60, 54, 90);
    });
    return o.position.set(1.5, 1.2, -0.78), o.rotation.x = -0.25, i.add(ut(0.72, 0.52, 0.08, q.dark, 1.5, 1.18, -0.84), o), r.set(0), i.tick = (a) => {
      e.rotation.y = a * 3;
      let c = a * 0.5 % 1, l = Math.min(1, c / 0.55), h = Math.floor(a * 0.5), u = Rn.smoothstep(l, 0, 1);
      t.move(c < 0.55 ? 0.012 : 0), s.forEach((d, p) => {
        let g = (p + h + u) % 4 * 0.6 - 0.25;
        d.position.x = g + 0.2;
        let _ = g > 0.7 ? 0.75 : 1;
        d.scale.y = _, d.position.y = 0.8 + 0.12 * _;
      }), n.position.set(0.95, 1.32 - (c > 0.6 ? Math.sin((c - 0.6) / 0.4 * Math.PI) * 0.28 : 0), 0.2);
    }, i.tags = [[[-1.45, 2.3, 0], ["Tangki pengaduk", "Mixing tank"]], [[0.95, 2.05, 0.6], ["Pres", "Press"]], [[1.65, 1.55, -0.7], ["HMI & SCADA", "HMI & SCADA"]]], i.h = 2.6, i;
  }
});
