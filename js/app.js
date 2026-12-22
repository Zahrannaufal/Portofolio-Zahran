// Interaksi halaman dan loop animasi
  function zc() {
    let i = Pn.dataset.theme == "dark";
    q.paint.color.set(Bs("--pop")), q.floor.color.set(i ? "#3a3e43" : "#c9cdd0"), Jh.color.set(i ? Bs("--pop") : "#f4f4f1"), Ne("[data-paint]").forEach((t) => t.setAttribute("aria-pressed", t.dataset.paint == Pn.dataset.paintc)), Ne("[data-mode]").forEach((t) => t.setAttribute("aria-pressed", t.dataset.mode == (ks.get("mode") || "auto"))), Lt("#tc").content = Bs("--field"), Ye?.paint(), Bc.forEach((t) => t.dirty = true);
  }
  var tu = matchMedia("(prefers-color-scheme: dark)");
  function eu(i) {
    ks.set("mode", i), Pn.dataset.theme = i == "auto" ? tu.matches ? "dark" : "light" : i, zc();
  }
  tu.addEventListener("change", () => (ks.get("mode") || "auto") == "auto" && eu("auto"));
  Ne("[data-mode]").forEach((i) => i.onclick = () => eu(i.dataset.mode));
  Ne("[data-paint]").forEach((i) => i.onclick = () => {
    Pn.dataset.paintc = i.dataset.paint, ks.set("paint", i.dataset.paint), zc();
  });
  Ne("[data-lang]").forEach((i) => i.onclick = () => {
    Qn = +i.dataset.lang, ks.set("lang", Qn), Yh(), Ye?.paint();
  });
  var nu = (i, t) => {
    let e = (n) => {
      i.setAttribute("aria-expanded", n), t.classList.toggle("open", n);
    };
    i.onclick = (n) => {
      n.stopPropagation(), e(i.getAttribute("aria-expanded") != "true");
    }, document.addEventListener("click", (n) => {
      (!t.contains(n.target) || n.target.closest("a")) && e(false);
    }), document.addEventListener("keydown", (n) => {
      n.key == "Escape" && t.classList.contains("open") && (e(false), i.focus());
    });
  };
  nu(Lt("#themeb"), Lt("#themep"));
  nu(Lt("#menub"), Lt("#nav"));
  Lt("#skills").onclick = (i) => {
    let t = i.target.closest("[data-s]");
    t && (Oc = t.dataset.s, Ne("[data-s]").forEach((e) => e.setAttribute("aria-pressed", e == t)), Zh());
  };
  Lt("#evid").onclick = (i) => {
    let t = i.target.closest("[data-go]");
    t && hs(+t.dataset.go, true);
  };
  var Hh, Gh = (i) => {
    let t = Lt("#toast");
    t.textContent = i, t.classList.add("open"), clearTimeout(Hh), Hh = setTimeout(() => t.classList.remove("open"), 2600);
  };
  Lt("#copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(an.email), Gh(Ut(["Alamat email disalin", "Email address copied"]));
    } catch {
      Gh(an.email);
    }
  };
  Lt("#vcf").onclick = () => {
    let i = document.createElement("a");
    i.href = URL.createObjectURL(new Blob([`BEGIN:VCARD\r
VERSION:3.0\r
N:Albasyit;Zahran Naufal;;;\r
FN:Zahran Naufal Albasyit\r
TITLE:Mechatronics\r
TEL;TYPE=CELL:+${an.wa}\r
EMAIL:${an.email}\r
URL:${an.li}\r
END:VCARD\r
`], { type: "text/vcard" })), i.download = "Zahran_Naufal_Albasyit.vcf", i.click(), setTimeout(() => URL.revokeObjectURL(i.href), 4e3);
  };
  Lt("#prt").onclick = () => print();
  var Vc = () => {
    let i = Lt("#fn").value.trim(), t = Lt("#fc").value.trim(), e = Lt("#fp").value.trim();
    return Qn ? `Hello Zahran,

I'm ${i || "(nama)"}${t ? ` from ${t}` : ""}. I have seen your portfolio and would like to talk with you${e ? ` about the ${e} position` : ""}.` : `Halo Zahran,

Saya ${i || "(name)"}${t ? ` dari ${t}` : ""}. Saya sudah melihat portofolio Anda dan ingin berdiskusi${e ? ` mengenai posisi ${e}` : ""}.`;
  }, Hc = () => {
    Lt("#msg").textContent = Vc();
  };
  ["fn", "fc", "fp"].forEach((i) => Lt("#" + i).addEventListener("input", Hc));
  Lt("#fwa").onclick = () => open(`https://wa.me/${an.wa}?text=${encodeURIComponent(Vc())}`, "_blank", "noopener");
  Lt("#fem").onclick = () => {
    location.href = `mailto:${an.email}?subject=${encodeURIComponent(Ut(["Undangan diskusi", "Invitation to talk"]))}&body=${encodeURIComponent(Vc())}`;
  };
  Ne("[data-lang]").forEach((i) => i.addEventListener("click", Hc));
  var K0 = Ne("#nav a"), Q0 = new IntersectionObserver((i) => i.forEach((t) => {
    t.isIntersecting && K0.forEach((e) => e.toggleAttribute("aria-current", e.hash == "#" + t.target.id));
  }), { rootMargin: "-45% 0px -50%" });
  Ne("main section[id]").forEach((i) => Q0.observe(i));
  document.querySelector("#top").addEventListener("click", () => scrollTo({ top: 0, behavior: on.matches ? "auto" : "smooth" }));
  Yh();
  Hc();
  hs(0);
  zc();
  var Wh = 0, Xh = 0;
  function j0(i, t) {
    Wh += i;
    for (let e of Bc) {
      if (!e.on && !t) continue;
      let n = on.matches && e !== ls;
      e === ls && Fc(i), !(n && !e.dirty && !t) && (e.tick(Wh, i), e.R.render(e.s, e.c), e.after(), e.dirty = false);
    }
    ls || Fc(i);
  }
  {
    let i = (t) => {
      let e = Math.min(0.05, (t - Xh) / 1e3 || 0);
      Xh = t, document.hidden || j0(e), requestAnimationFrame(i);
    };
    requestAnimationFrame(i);
  }
