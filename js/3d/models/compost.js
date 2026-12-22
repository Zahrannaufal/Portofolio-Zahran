// Model & animasi 3D proyek: compost
Object.assign(Bh, {
  compost() {
    let i = ge(vi(4.6, 3)), t = ua(3.9, 0.8, 1);
    t.position.z = -0.35, i.add(t), i.add(ut(0.1, 1.1, 0.1, q.paint, -0.3, 1.4, -0.9), ut(0.1, 1.1, 0.1, q.paint, -0.3, 1.4, 0.2), ut(0.16, 0.16, 1.25, q.paint, -0.3, 1.95, -0.35), ut(0.24, 0.16, 0.24, q.dark, -0.3, 1.82, -0.35));
    let e = ge(ut(0.4, 0.24, 0.05, q.paint, 0, 0, 0.3), Vt(0.04, 0.7, q.metal, 0, 0, -0.05, "z"));
    e.position.set(0.75, 1.18, -1.05), i.add(e, ut(0.34, 0.34, 0.55, q.body, 0.75, 1.18, -1.25)), ((r, o, a) => {
      i.add(ut(0.95, 0.06, 0.85, a, r, 0.05, o), ut(0.95, 0.7, 0.05, a, r, 0.37, o + 0.42), ut(0.95, 0.7, 0.05, a, r, 0.37, o - 0.42), ut(0.05, 0.7, 0.85, a, r - 0.47, 0.37, o), ut(0.05, 0.7, 0.85, a, r + 0.47, 0.37, o));
    })(0.75, 0.72, q.green), i.add(ut(0.82, 0.35, 0.72, q.soil, 0.75, 0.28, 0.72, 0.1));
    let s = [0, 1, 2, 3].map((r) => {
      let o = r % 2 ? ge(ut(0.26, 0.26, 0.26, q.metal, 0, 0.13, 0)) : ge(yi(0.17, q.grass, 0, 0.16, 0), Vt(0.02, 0.1, q.wood, 0, 0.34, 0));
      return i.add(o), o;
    });
    return i.tick = (r) => {
      t.move(0);
      let o = r * 0.55;
      t.move(0.55 / 60);
      let a = 0;
      s.forEach((c, l) => {
        let h = (o + l * 0.98) % 3.9 - 1.95, u = -0.35, d = 1;
        if (!(l % 2) && h > 0.6) {
          let p = Math.min(1, (h - 0.6) / 0.45);
          a = Math.max(a, p < 1 ? Math.sin(p * Math.PI) : 0), u = -0.35 + p * 1.07, d = 1 - Math.max(0, (p - 0.45) / 0.55) ** 2 * 0.6, h = 0.75, c.visible = p < 1;
        } else c.visible = true;
        c.position.set(h, d, u);
      }), e.position.z = -1.05 + a * 0.42;
    }, i.tags = [[[-0.3, 2.15, -0.35], ["Sensor", "Sensor"]], [[0.75, 1.6, -1.25], ["Pendorong", "Pusher"]], [[1.45, 0.8, 0.95], ["Bahan kompos", "Compost feed"]]], i.h = 2.4, i;
  }
});
