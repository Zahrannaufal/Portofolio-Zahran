// Renderer, kamera, dan lampu
  var Bc = [];
  function kc(i, t, e = {}) {
    let n;
    try {
      n = new Fr({ canvas: i, alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return i.parentElement.classList.add("nogl"), null;
    }
    n.setPixelRatio(Math.min(devicePixelRatio, 1.75)), n.toneMapping = gc, n.toneMappingExposure = 1, n.shadowMap.enabled = true, n.shadowMap.type = mc;
    let s = new es(), r = new Ae(26, 1, 0.1, 80), o = new ts(n);
    s.environment = o.fromScene(new la(), 0.04).texture, s.environmentIntensity = 0.62, o.dispose();
    let a = new sa("#fff", 2.1);
    a.position.set(-4, 8, 6), a.castShadow = true, a.shadow.mapSize.set(1536, 1536), Object.assign(a.shadow.camera, { left: -5, right: 5, top: 6, bottom: -3, near: 1, far: 24 }), a.shadow.radius = 5, a.shadow.normalBias = 0.03, s.add(a);
    let c = new Xt(new $n(40, 40), new jr({ opacity: e.shade ?? 0.22 }));
    c.rotation.x = -Math.PI / 2, c.position.y = e.ground ?? -0.14, c.receiveShadow = true, s.add(c);
    let l = { R: n, s, c: r, cv: i, on: false, dirty: true, ext: t, tick() {
    }, after() {
    }, fit() {
      let h = i.clientWidth, u = i.clientHeight;
      if (!h || !u) return;
      n.setSize(h, u, false), r.aspect = h / u;
      let d = l.ext, p = Math.tan(13 * Math.PI / 180), g = Math.max(d.h / 2 / p, d.w / 2 / p / r.aspect) + (d.d ?? 1), _ = e.el ?? 0.12;
      r.position.set(d.x, d.y + Math.sin(_) * g, Math.cos(_) * g), r.lookAt(d.x, d.y, 0), r.updateProjectionMatrix(), l.dirty = true;
    } };
    return new ResizeObserver(() => l.fit()).observe(i), new IntersectionObserver((h) => {
      l.on = h[0].isIntersecting, l.dirty = true;
    }, { rootMargin: "80px" }).observe(i), Bc.push(l), l;
  }
