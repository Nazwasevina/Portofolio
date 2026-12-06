document.addEventListener("DOMContentLoaded", function () {
  // 1. Set Tahun Otomatis di Footer
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Tutup Menu Hamburger Otomatis Saat Link Diklik (Tampilan Mobile)
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.getElementById("navbarNav");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
          toggle: false,
        });
        bsCollapse.hide();
      }
    });
  });

  // 3. Animasi Muncul Halus (Scroll Reveal)
  const revealElements = document.querySelectorAll(".reveal");

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const revealPoint = 80;

    revealElements.forEach((el) => {
      const elementTop = el.getBoundingClientRect().top;
      if (elementTop < windowHeight - revealPoint) {
        el.classList.add("active");
      }
    });
  };

  // Jalankan saat halaman dimuat dan saat di-scroll
  revealOnScroll();
  window.addEventListener("scroll", revealOnScroll);

  // 4. Validasi Contact Form
  const contactForm = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault(); // Mencegah reload halaman

      const nameInput = document.getElementById("senderName");
      const emailInput = document.getElementById("senderEmail");
      const messageInput = document.getElementById("senderMessage");

      const nameValue = nameInput.value.trim();
      const emailValue = emailInput.value.trim();
      const messageValue = messageInput.value.trim();

      let isValid = true;

      // Validasi Nama (minimal 2 karakter)
      if (nameValue.length < 2) {
        nameInput.classList.add("is-invalid");
        nameInput.classList.remove("is-valid");
        isValid = false;
      } else {
        nameInput.classList.remove("is-invalid");
        nameInput.classList.add("is-valid");
      }

      // Validasi Email (menggunakan pola regex standar)
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailValue)) {
        emailInput.classList.add("is-invalid");
        emailInput.classList.remove("is-valid");
        isValid = false;
      } else {
        emailInput.classList.remove("is-invalid");
        emailInput.classList.add("is-valid");
      }

      // Validasi Pesan (minimal 10 karakter)
      if (messageValue.length < 10) {
        messageInput.classList.add("is-invalid");
        messageInput.classList.remove("is-valid");
        isValid = false;
      } else {
        messageInput.classList.remove("is-invalid");
        messageInput.classList.add("is-valid");
      }

      // Jika semua input valid
      if (isValid) {
        formAlert.className = "alert alert-success";
        formAlert.innerHTML = `
          <i class="bi bi-check-circle-fill me-2"></i>
          Terima kasih, <strong>${escapeHTML(nameValue)}</strong>! Pesan Anda telah berhasil divalidasi (simulasi pengiriman berhasil).
        `;
        formAlert.classList.remove("d-none");

        // Reset form dan kelas validasi
        contactForm.reset();
        [nameInput, emailInput, messageInput].forEach((input) => {
          input.classList.remove("is-valid");
        });
      } else {
        formAlert.className = "alert alert-danger";
        formAlert.innerHTML = `
          <i class="bi bi-exclamation-triangle-fill me-2"></i>
          Mohon periksa kembali isian formulir Anda. Pastikan semua kolom terisi dengan benar.
        `;
        formAlert.classList.remove("d-none");
      }
    });
  }

  // Fungsi keamanan untuk mencegah injeksi karakter HTML pada tampilan alert
  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, function (tag) {
      const charsToReplace = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;",
      };
      return charsToReplace[tag] || tag;
    });
  }
});