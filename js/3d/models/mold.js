// Model & animasi 3D proyek: mold
Object.assign(Bh, {
  mold() {
    let i = ge(vi(4.6, 2.6));
    i.add(ut(4.1, 0.3, 1.3, q.dark, 0, 0.15, 0));
    for (let c of [0.75, 1.95]) for (let l of [-0.62, 0.62]) i.add(Vt(0.06, 3.7, q.metal, 0, c, l, "x"));
    i.add(ut(0.26, 1.75, 1.6, q.body, -1.8, 1.15, 0), ut(0.26, 1.75, 1.6, q.body, 1.8, 1.15, 0));
    let t = (c) => ge(ut(0.62, 1.3, 1.05, q.metal, 0, 1.35, 0), ut(0.18, 1.5, 1.25, q.paint, c * 0.4, 1.35, 0)), e = t(-1), n = t(1);
    n.position.x = 0.6, i.add(e, n);
    let s = ut(0.16, 0.5, 0.5, q.hot, 0.18, 1.35, 0, 0.05);
    i.add(s);
    let r = new pi([[0.6, 2, 0.35], [0.6, 2.55, 0.35], [1.2, 2.75, 0.3], [1.75, 2.6, 0.5], [2.05, 1.9, 0.95], [2.05, 0.9, 1]].map((c) => new C(...c)));
    i.add(cs(new Xt(new is(r, 80, 0.06, 12), q.water)));
    let o = new pi([[0.6, 2, -0.35], [0.6, 2.45, -0.35], [1.1, 2.55, -0.4], [1.8, 2.4, -0.6], [2.1, 1.6, -1], [2.1, 0.2, -1]].map((c) => new C(...c)));
    i.add(cs(new Xt(new is(o, 80, 0.06, 12), q.hot)));
    let a = [...Array(6)].map((c, l) => {
      let h = yi(0.1, l < 3 ? q.water : q.hot, 0, 0, 0);
      return i.add(h), h;
    });
    return i.add(ut(0.36, 0.3, 0.3, q.paint, 2.05, 0.72, 1), Vt(0.12, 0.34, q.dark, 2.05, 1.02, 1), ut(0.28, 0.45, 0.28, q.metal, 2.05, 0.35, 1)), i.tick = (c) => {
      let l = c % 7 / 7, h = Rn.smoothstep(l, 0.55, 0.68) * (1 - Rn.smoothstep(l, 0.86, 0.98));
      e.position.x = -0.04 - h * 0.85, s.position.x = 0.28 - h * 0.3, s.position.y = 1.35 - Math.max(0, (l - 0.7) / 0.12) ** 2 * 1, s.visible = l < 0.8, a.forEach((u, d) => {
        let p = (c * 0.35 + d % 3 / 3) % 1;
        u.position.copy((d < 3 ? r : o).getPoint(d < 3 ? 1 - p : p));
      });
    }, i.tags = [[[2.1, 1.35, 1], ["Solenoid valve 24VDC", "24VDC solenoid valve"]], [[1.2, 2.95, 0.3], ["Air pendingin masuk", "Coolant in"]], [[-0.3, 2.3, 0], ["Mold", "Mold"]]], i.h = 2.8, i;
  }
});
