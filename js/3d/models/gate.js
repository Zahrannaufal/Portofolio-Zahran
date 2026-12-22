// Model & animasi 3D proyek: gate
Object.assign(Bh, {
  gate() {
    let i = ge(vi(4.6, 2.9));
    i.add(ut(4.5, 0.02, 1.7, q.rubber, 0, 0.01, 0.35, 5e-3));
    for (let a = 0; a < 5; a++) i.add(ut(0.45, 0.01, 0.06, q.white, -1.9 + a * 0.95, 0.026, 0.35, 3e-3));
    let t = ge(ut(2.05, 0.42, 1, q.paint, 0, 0.44, 0, 0.13), ut(1.2, 0.4, 0.86, q.glass, -0.1, 0.82, 0, 0.13), ut(1, 0.06, 0.8, q.paint, -0.1, 1.03, 0));
    for (let a of [-0.62, 0.65]) for (let c of [-0.5, 0.5]) t.add(Vt(0.22, 0.14, q.dark, a, 0.22, c, "z"), Vt(0.11, 0.16, q.metal, a, 0.22, c, "z"));
    t.add(ut(0.05, 0.1, 0.2, q.white, 1.02, 0.5, 0.33), ut(0.05, 0.1, 0.2, q.white, 1.02, 0.5, -0.33));
    let e = Fh(2.3, 1.15, 1.2);
    e.position.y = 0.6, t.add(e), t.position.set(-0.95, 0, 0.35), i.add(t), i.add(ut(0.36, 1.1, 0.36, q.body, 1.25, 0.55, -0.85));
    let n = ge();
    for (let a = 0; a < 8; a++) n.add(ut(0.09, 0.12, 0.27, a % 2 ? q.white : q.red, 0, 0, 0.13 + a * 0.27, 0.02));
    n.position.set(1.25, 0.98, -0.8), i.add(n), i.add(ut(0.09, 2.3, 0.09, q.metal, 0.45, 1.15, -1.05), Oh(0.45, 2.35, -0.95));
    let s = Cc(0.95, 1.75, -0.05, 1.55, -0.35);
    s.rotation.set(-0.6, Math.PI / 4, -0.35), i.add(s);
    let r = Fs(1.15, 0.78, (a, c, l) => {
      a.fillStyle = "#f3f1e6", a.fillRect(0, 0, c, l), a.fillStyle = "#2b7a4b", a.fillRect(0, 0, c, 34), a.fillStyle = "#fff", a.font = "bold 26px sans-serif", a.fillText("STNK", 12, 27), a.fillStyle = "#8a8f86";
      for (let h = 0; h < 4; h++) a.fillRect(14, 54 + h * 28, [150, 190, 120, 170][h], 11);
      a.strokeStyle = "#e5341f", a.lineWidth = 5, a.strokeRect(8, 46, 206, 58);
    }), o = ge(ut(1.24, 0.87, 0.05, q.dark, 0, 0, -0.04), r);
    return o.position.set(1.85, 1.95, -0.75), i.add(o, ut(0.07, 1.6, 0.07, q.metal, 1.85, 0.8, -0.85)), i.tick = (a) => {
      let c = a % 9 / 9, l = Rn.smoothstep(c, 0.3, 0.42) * (1 - Rn.smoothstep(c, 0.85, 0.95));
      n.rotation.x = -l * 1.35;
    }, i.tags = [[[0.45, 2.65, -0.95], ["Kamera wajah & kendaraan", "Face & vehicle camera"]], [[1.9, 2.5, -0.7], ["OCR STNK", "STNK OCR"]], [[1.3, 1.1, 1.3], ["Palang ESP32", "ESP32 barrier"]]], i.h = 2.8, i;
  }
});
