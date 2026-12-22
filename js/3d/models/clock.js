// Model & animasi 3D proyek: clock
Object.assign(Bh, {
  clock() {
    let i = ge(vi(4.2, 2.2));
    i.add(ut(2.9, 1.35, 0.42, q.dark, -0.3, 0.95, 0, 0.1), ut(3.02, 0.12, 0.62, q.paint, -0.3, 0.22, 0));
    let t = "", e = Fs(2.6, 1.05, (s, r, o, a = "") => {
      s.fillStyle = "#160b0a", s.fillRect(0, 0, r, o);
      let c = ["1110111", "0010010", "1011101", "1011011", "0111010", "1101011", "1101111", "1010010", "1111111", "1111011"], l = (h, u) => {
        let g = (m, f, E, S, x) => {
          s.fillStyle = m == "1" ? "#ff4a2e" : "#2b1412", s.fillRect(u + f, 30 + E, S, x);
        }, _ = c[+h];
        g(_[0], 12, 0, 54, 13), g(_[1], 0, 12, 13, 68), g(_[2], 65, 12, 13, 68), g(_[3], 12, 86, 54, 13), g(_[4], 0, 98, 13, 68), g(_[5], 65, 98, 13, 68), g(_[6], 12, 172, 54, 13);
      };
      a && (l(a[0], 28), l(a[1], 128), l(a[2], 292), l(a[3], 392), s.fillStyle = a[4] == "1" ? "#ff4a2e" : "#2b1412", s.fillRect(241, 80, 16, 16), s.fillRect(241, 154, 16, 16));
    }, 512);
    e.position.set(-0.3, 0.95, 0.22), i.add(e), i.add(Vt(0.035, 1, q.dark, 0.95, 2.1, -0.05), Vt(0.06, 0.14, q.metal, 0.95, 1.68, -0.05)), i.add(ut(0.55, 0.35, 0.45, q.body, 1.65, 0.18, 0.4), Vt(0.03, 0.8, q.dark, 1.65, 0.72, 0.35));
    let n = [0, 1, 2].map(() => {
      let s = new Xt(new Qr(0.3, 0.016, 8, 48), new We({ color: "#e5341f", transparent: true }));
      return s.position.set(0.95, 2.6, -0.05), i.add(s), s;
    });
    return i.tick = (s) => {
      let r = /* @__PURE__ */ new Date(), o = String(r.getHours()).padStart(2, 0) + String(r.getMinutes()).padStart(2, 0) + (r.getSeconds() % 2 ? 1 : 0);
      o != t && (t = o, e.redraw(o)), n.forEach((a, c) => {
        let l = (s * 0.45 + c / 3) % 1;
        a.scale.setScalar(0.35 + l * 1.9), a.material.opacity = 1 - l;
      });
    }, i.tags = [[[0.95, 2.75, 0], ["Antena LoRa", "LoRa antenna"]], [[1.75, 1.2, 0.4], ["Node kedua", "Second node"]], [[-1.2, 1.75, 0.2], ["ESP32", "ESP32"]]], i.h = 2.9, i;
  }
});
