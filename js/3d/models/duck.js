// Model & animasi 3D proyek: duck
Object.assign(Bh, {
  duck() {
    let i = ge(vi(4.2, 3, q.grass)), t = [];
    for (let s = 0; s <= 7; s++) i.add(ut(0.07, 0.5, 0.07, q.wood, -2 + s * 4 / 7, 0.25, -1.4));
    i.add(ut(4.1, 0.06, 0.05, q.wood, 0, 0.4, -1.4), ut(4.1, 0.06, 0.05, q.wood, 0, 0.2, -1.4)), i.add(Vt(0.62, 0.05, q.water, -1.15, 0.03, 0.75)), i.add(ut(0.09, 2.6, 0.09, q.metal, 1.75, 1.3, -1.15), ut(1.5, 0.08, 0.08, q.metal, 1.05, 2.6, -1.15), Oh(0.35, 2.5, -1.15));
    let e = Cc(1.75, 2.4, 0.2, 1.25, -0.3);
    e.rotation.set(-0.25, Math.PI / 4, 0), i.add(e), i.add(ut(0.5, 0.62, 0.16, q.body, 1.75, 1.15, -1.02));
    let n = Fs(0.38, 0.24, (s, r, o) => {
      s.fillStyle = "#10212b", s.fillRect(0, 0, r, o), s.fillStyle = "#7df0a8", s.font = "bold 84px sans-serif", s.fillText("ESP32", 12, o * 0.62, r - 24);
    });
    return n.position.set(1.75, 1.22, -0.935), i.add(n), [[-0.7, -0.4, 0.3], [0.35, 0.15, -0.5], [1.15, 0.85, 2.6], [-0.15, 0.95, 0.1]].forEach(([s, r, o], a) => {
      let c = G0(a == 3 ? 0.78 : 1), l = Fh(1.05, 0.95, 0.75);
      l.position.y = 0.42;
      let h = ge(c, l);
      h.position.set(s, 0, r), h.rotation.y = -o, i.add(h), t.push([h, c, s, r, o, a]);
    }), i.tick = (s) => t.forEach(([r, o, a, c, l, h]) => {
      r.position.x = a + Math.sin(s * 0.35 + h * 2) * 0.16, r.position.z = c + Math.cos(s * 0.3 + h) * 0.1, r.rotation.y = -l + Math.sin(s * 0.4 + h) * 0.4, o.position.y = Math.abs(Math.sin(s * 3 + h)) * 0.035;
    }), i.tags = [[[0.35, 2.75, -1.15], ["Kamera YOLOv11", "YOLOv11 camera"]], [[1.9, 1.55, -1], ["ESP32", "ESP32"]], [[-0.8, 1.15, -0.3], ["Deteksi objek", "Object detection"]]], i.h = 2.9, i;
  }
});
