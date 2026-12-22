// Model & animasi 3D proyek: water
Object.assign(Bh, {
  water() {
    let i = ge(vi(4, 2.2));
    i.add(Vt(0.2, 4, q.metal, 0, 0.75, 0, "x"), Vt(0.3, 0.22, q.paint, -0.98, 0.75, 0, "x"), Vt(0.3, 0.22, q.paint, 0.98, 0.75, 0, "x"), Vt(0.62, 0.7, q.water, 0, 0.8, 0), Vt(0.72, 0.14, q.paint, 0, 1.2, 0));
    let t = 12847, e = Fs(1.12, 0.62, (a, c, l) => {
      a.fillStyle = "#fff", a.fillRect(0, 0, c, l), [...String(Math.floor(t)).padStart(6, "0")].forEach((u, d) => {
        a.fillStyle = d > 4 ? "#c92a1c" : "#17191b", a.fillRect(8 + d * 41, l * 0.18, 36, l * 0.5), a.fillStyle = "#fff", a.font = "bold 50px sans-serif", a.fillText(u, 12 + d * 41, l * 0.57);
      }), a.fillStyle = "#17191b", a.font = "bold 26px sans-serif", a.fillText("m\xB3", c - 48, l * 0.93);
    }), n = ge(ut(1.24, 0.74, 0.1, q.body, 0, 0, -0.07), e);
    n.position.set(0, 1.55, 0.1), n.rotation.x = -0.5, i.add(n), i.add(ut(0.09, 2.7, 0.09, q.metal, -1.5, 1.35, -0.6), ut(1.6, 0.08, 0.08, q.metal, -0.75, 2.7, -0.6), ut(0.08, 0.08, 1.5, q.metal, 0, 2.7, 0.1));
    let s = ge(ut(0.62, 0.42, 0.12, q.dark, 0, 0, 0), Vt(0.12, 0.16, q.metal, 0, 0.02, 0.1, "z"), ut(0.1, 0.1, 0.05, q.white, 0.2, -0.1, 0.07));
    s.position.set(0, 2.62, 0.95), s.rotation.x = 2.1, s.rotation.z = Math.PI, i.add(s);
    let r = Cc(0.75, 1.15, 0, 2.08, 0.55);
    r.rotation.set(0.45, Math.PI / 4, 0, "XYZ"), i.add(r);
    for (let a of [-1.7, 1.7]) i.add(ut(0.3, 0.6, 0.5, q.dark, a, 0.3, 0));
    let o = 0;
    return i.tick = (a) => {
      let c = 12847 + Math.floor(a * 1.2);
      c != o && (o = t = c, e.redraw());
    }, i.tags = [[[0, 2.95, 0.9], ["ESP32-CAM", "ESP32-CAM"]], [[1.25, 1.45, 0.5], ["Angka dibaca OCR", "Digits read by OCR"]], [[-1.35, 1.05, 0.1], ["Pipa air", "Water pipe"]]], i.h = 3, i;
  }
});
