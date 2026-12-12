const form = document.getElementById("registrationForm");
const successNotice = document.getElementById("successNotice");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const fields = ["nama", "nim", "email", "prodi", "alasan"];

function showError(field, message) {
  const input = document.getElementById(field);
  document.getElementById(`${field}Error`).textContent = message;
  input.classList.toggle("input-error", Boolean(message));
}

function validateForm(data) {
  let valid = true;

  fields.forEach(field => {
    if (!String(data[field]).trim()) {
      showError(field, "Kolom ini wajib diisi.");
      valid = false;
    } else {
      showError(field, "");
    }
  });

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (data.email.trim() && !emailPattern.test(data.email.trim())) {
    showError("email", "Masukkan alamat email dengan format yang benar.");
    valid = false;
  }

  if (data.nim.trim() && !/^[0-9]+$/.test(data.nim.trim())) {
    showError("nim", "NIM hanya boleh berisi angka.");
    valid = false;
  }

  return valid;
}

fields.forEach(field => {
  const input = document.getElementById(field);
  input.addEventListener("input", () => {
    showError(field, "");
    successNotice.className = "notice";
    successNotice.textContent = "";
  });
  input.addEventListener("change", () => showError(field, ""));
});

form.addEventListener("submit", event => {
  event.preventDefault();
  successNotice.className = "notice";
  successNotice.textContent = "";

  const data = {
    nama: document.getElementById("nama").value,
    nim: document.getElementById("nim").value,
    email: document.getElementById("email").value,
    prodi: document.getElementById("prodi").value,
    alasan: document.getElementById("alasan").value
  };

  if (!validateForm(data)) {
    successNotice.textContent = "Periksa kembali data yang kamu masukkan.";
    successNotice.className = "notice error";
    return;
  }

  // Data disimpan pada browser yang digunakan, bukan ke server.
  const registrations = JSON.parse(localStorage.getItem("pendaftaranHimaSI") || "[]");
  registrations.push({ ...data, tanggalDaftar: new Date().toISOString() });
  localStorage.setItem("pendaftaranHimaSI", JSON.stringify(registrations));

  successNotice.textContent = `Pendaftaran berhasil dikirim, ${data.nama}! Data tersimpan pada browser ini.`;
  successNotice.className = "notice success";
  form.reset();
  fields.forEach(field => showError(field, ""));
});
