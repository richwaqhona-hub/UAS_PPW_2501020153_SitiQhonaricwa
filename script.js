// Data simulasi praktikum
const kegiatan = [
  { nama: "Seminar karier", kategori: "Pengembangan diri", waktu: "09.00", lokasi: "Aula FTTK",
    deskripsi: "Dapatkan wawasan karier dan persiapan memasuki dunia kerja." },
  { nama: "Workshop portofolio", kategori: "Akademik", waktu: "13.00", lokasi: "Lab Komputer",
    deskripsi: "Susun karya dan portofolio melalui kegiatan praktik." },
  { nama: "Aksi bersih pesisir", kategori: "Sosial", waktu: "08.00", lokasi: "Titik kumpul kampus",
    deskripsi: "Ikut menjaga kebersihan lingkungan pesisir." }
];

const $ = (id) => document.getElementById(id);
let kategoriAktif = "Semua";

function tampilkan() {
  const kunci = $("cari").value.trim().toLowerCase();
  const hasil = kegiatan.filter((k) =>
    (kategoriAktif === "Semua" || k.kategori === kategoriAktif) &&
    Object.values(k).join(" ").toLowerCase().includes(kunci)
  );

  $("kartu").innerHTML = hasil.map((k) => `
    <article class="item">
      <span class="label">${k.kategori}</span>
      <h3>${k.nama}</h3>
      <p>${k.deskripsi}</p>
      <p class="info">${k.waktu} · ${k.lokasi}</p>
      <button type="button" class="tombol" data-nama="${k.nama}">Saya berminat</button>
    </article>`).join("");

  $("jadwal").innerHTML = hasil.length
    ? hasil.map((k) => `<tr><td>${k.nama}</td><td>${k.waktu}</td><td>${k.lokasi}</td></tr>`).join("")
    : `<tr><td colspan="3">Tidak ada jadwal yang cocok.</td></tr>`;

  $("status").textContent = hasil.length
    ? `Menampilkan ${hasil.length} kegiatan.`
    : "Kegiatan tidak ditemukan. Coba kata kunci lain atau pilih Semua.";
}

$("cari").addEventListener("input", tampilkan);

document.querySelector(".filter").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  kategoriAktif = chip.dataset.kategori;
  document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === chip));
  tampilkan();
});

// Tombol "Saya berminat" mengisi formulir secara otomatis
$("kartu").addEventListener("click", (e) => {
  const tombol = e.target.closest("button[data-nama]");
  if (!tombol) return;
  $("topik").value = "pendaftaran";
  $("pesan").value = `Saya berminat mengikuti ${tombol.dataset.nama}.`;
  $("sukses").textContent = "";
  $("bagianForm").scrollIntoView({ behavior: "smooth" });
  $("nama").focus({ preventScroll: true });
});

const aturan = {
  nama: (v) => (v ? "" : "Isi nama lengkapmu."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Isi email yang valid, contoh nama@email.com."),
  topik: (v) => (v ? "" : "Pilih salah satu topik."),
  pesan: (v) => (v ? "" : "Tulis pesanmu.")
};

function periksa(id) {
  const pesanGalat = aturan[id]($(id).value.trim());
  $("err-" + id).textContent = pesanGalat;
  $(id).setAttribute("aria-invalid", Boolean(pesanGalat));
  return !pesanGalat;
}

$("formMinat").addEventListener("submit", (e) => {
  e.preventDefault();
  const salah = Object.keys(aturan).filter((id) => !periksa(id));
  if (salah.length) {
    $("sukses").textContent = "";
    $(salah[0]).focus();
    return;
  }
  $("sukses").textContent = `Terima kasih, ${$("nama").value.trim()}. Minatmu sudah tercatat (simulasi).`;
  e.target.reset();
});

// Hapus pesan galat begitu isian diperbaiki
$("formMinat").addEventListener("input", (e) => {
  if (e.target.getAttribute("aria-invalid") === "true") periksa(e.target.id);
});

tampilkan();
