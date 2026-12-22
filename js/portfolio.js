// Isi karya Anda di sini: [judul, keterangan, gambar (opsional)]
const data = {
  Projects: [
    [
      "Website portofolio",
      "Dibuat dengan HTML, CSS, dan JavaScript, terhubung ke Supabase untuk komentar dan pesan.",
      "images/karya/jaringan-lapangan.jpg",
    ],
    [
      "Konfigurasi jaringan MikroTik",
      "Latihan konfigurasi router MikroTik: DHCP, VLAN, dan pengalamatan IP.",
      "images/karya/website.jpg",
    ],
    [
      "Rangkaian elektronik",
      "Rakitan Arduino dengan berbagai sensor dan komponen cetak 3D.",
      "images/karya/mikrotik.jpg",
    ],
    [
      "Perakitan dan perbaikan komputer",
      "Pengecekan dan perawatan komponen di dalam casing komputer.",
      "images/karya/elektronik.jpg",
    ],
    [
      "Pekerjaan jaringan di lapangan",
      "Pemasangan dan pengecekan kabel jaringan di tiang.",
      "images/karya/komputer.jpg",
    ],
  ],
  Certificates: [
    [
      "JavaScript untuk GameDev",
      "Gamelab Indonesia, nilai 98, dinyatakan lulus. Salatiga, 20 April 2026.",
      "images/karya/gamelab.jpg",
    ],
    [
      "Pelatihan Fiber Optic",
      "Peserta seminar di Gedung Rimberio, 30 November 2025.",
      "images/karya/fiber-optic.jpg",
    ],
    [
      "Certificate of Appreciation",
      "Penghargaan atas dedikasi dan kerja keras untuk Ingoude Company.",
      "images/karya/ingoude.jpg",
    ],
    [
      "Certificate of Appreciation",
      "Penghargaan atas kerja keras, dedikasi, dan hasil yang luar biasa.",
      "images/karya/apresiasi-2.jpg",
    ],
    [
      "Certificate of Appreciation",
      "Penghargaan atas kontribusi, kinerja, dan dedikasi.",
      "images/karya/apresiasi-4.jpg",
    ],
  ],
  Awards: [
    [
      "Juara 2 TechVista 2025",
      "Diselenggarakan Vidyalankar School of Information Technology, Mumbai, 28 Februari dan 1 Maret 2025.",
      "images/karya/techvista.jpg",
    ],
    [
      "Champion Basketball",
      "Juara basket divisi putra bersama Tim Uhab.",
      "images/karya/champion.jpg",
    ],
  ],
};
const list = document.getElementById("list"),
  bs = document.querySelectorAll(".tabs button");
function show(k) {
  list.innerHTML =
    data[k]
      .map(
        ([t, d, i]) =>
          `<div class="box">${i ? `<img class="thumb" src="${i}" alt="" loading="lazy">` : ""}<h3>${t}</h3><p>${d}</p></div>`,
      )
      .join("") ||
    '<div class="box"><p>Belum ada data. Segera ditambahkan.</p></div>';
  bs.forEach((b) => b.setAttribute("aria-pressed", b.textContent == k));
}
bs.forEach((b) => (b.onclick = () => show(b.textContent)));
show("Projects");
const vt = (f) =>
  document.startViewTransition && !still
    ? document.startViewTransition(f)
    : f();
bs.forEach(
  (b) =>
    (b.onclick = () =>
      vt(() => {
        show(b.textContent);
        list
          .querySelectorAll(".box")
          .forEach((e, i) => (e.style.viewTransitionName = "c" + i));
      })),
);
const modal = document.getElementById("modal"),
  mb = modal.firstElementChild;
let src;
list.onclick = (e) => {
  src = e.target.closest(".box");
  if (!src || !src.querySelector("h3")) return;
  src.style.viewTransitionName = "share";
  vt(() => {
    src.style.viewTransitionName = "";
    const im = src.querySelector("img"),
      mi = mb.querySelector("img");
    mi.hidden = !im;
    if (im) {
      mi.src = im.src;
      mi.alt = src.querySelector("h3").textContent;
    }
    mb.querySelector("h3").textContent = src.querySelector("h3").textContent;
    mb.querySelector("p").textContent = src.querySelector("p").textContent;
    mb.style.viewTransitionName = "share";
    modal.hidden = false;
  });
};
function shut() {
  if (modal.hidden) return;
  const t = vt(() => {
    modal.hidden = true;
    mb.style.viewTransitionName = "";
    src.style.viewTransitionName = "share";
  });
  const end = () => (src.style.viewTransitionName = "");
  t ? t.finished.then(end) : end();
}
mb.querySelector("button").onclick = shut;
addEventListener("keydown", (e) => e.key == "Escape" && shut());
