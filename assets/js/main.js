(() => {
  "use strict";

  // Isi dengan scan sertifikat ASLI (taruh gambarnya di assets/certificates/)
  const defaultCertificates = [
    // { id: "cert-1", title: "Judul", issuer: "Penerbit", image: "assets/certificates/nama.jpg", isDefault: true },
  ];

  const projectDetails = {
    "dns-web": {
      tag: "INFRASTRUKTUR JARINGAN",
      title: "DNS & Web Server Architecture (BIND9 & Apache2)",
      desc: "Merancang dan mengimplementasikan layanan DNS otoritatif serta web server multi-domain pada Ubuntu Server dengan konfigurasi VirtualHost dan pengamanan firewall UFW.",
      points: [
        "Konfigurasi forward dan reverse DNS lookup zone menggunakan BIND9.",
        "Pengelolaan VirtualHost Apache2 terpisah untuk domain utama dan portal subdomain.",
        "Hardening port layanan (53, 80, 443, 22) dengan aturan firewall UFW.",
      ],
      stack: ["Ubuntu Server", "BIND9", "Apache2", "VirtualHost", "UFW Firewall"],
    },
    "mail-ssh": {
      tag: "EMAIL & REMOTE ACCESS",
      title: "Mail Server & Hardened Remote Access",
      desc: "Implementasi layanan email lokal lengkap (SMTP & IMAP) beserta antarmuka Webmail serta administrasi jarak jauh yang aman.",
      points: [
        "Konfigurasi Postfix (SMTP) dan Dovecot (IMAP/POP3) dengan penyimpanan Maildir.",
        "Integrasi akses Webmail serta verifikasi resolusi MX record.",
        "Pengamanan akses remote via OpenSSH dan analisis protokol Telnet vs SSH.",
      ],
      stack: ["Postfix", "Dovecot", "Webmail", "OpenSSH", "Telnet"],
    },
    "linux-auto": {
      tag: "OTOMASI SISTEM LINUX",
      title: "Linux Automation & Database Concurrency",
      desc: "Membangun skrip otomasi pemantauan server, penjadwalan tugas otomatis, serta pengujian konkurensi transaksi database pada Debian 13 dan Ubuntu.",
      points: [
        "Penulisan skrip Bash defensif menggunakan set -euo pipefail.",
        "Penjadwalan backup otomatis dan health-check melalui Cron dan Systemd Timer.",
        "Simulasi serta pengujian manajemen konkurensi pada database MariaDB.",
      ],
      stack: ["Bash", "Cron", "Systemd Timer", "MariaDB", "Debian 13"],
    },
    sipmas: {
      tag: "FULL-STACK WEB",
      title: "SIPMAS — Sistem Informasi Pelayanan",
      desc: "Aplikasi web sistem informasi pelayanan untuk mendigitalisasi alur permohonan, pemantauan status, dan pengelolaan arsip secara terstruktur.",
      points: [
        "Perancangan skema relasional database MySQL yang terstruktur.",
        "Pembuatan dashboard responsif berbasis peran pengguna.",
        "Implementasi arsitektur MVC menggunakan PHP dan Laravel.",
      ],
      stack: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "MySQL"],
    },
    sibermas: {
      tag: "OTOMASI & PORTAL",
      title: "SIBERMAS — Portal Magang & BKK",
      desc: "Sistem portal pengelolaan program magang dan Bursa Kerja Khusus (BKK) berbasis otomasi Excel VBA untuk mempercepat rekapitulasi dan validasi data.",
      points: [
        "Otomasi validasi data multi-sheet dan laporan status via Excel VBA.",
        "Mengurangi kesalahan input manual melalui formulir macro terstruktur.",
        "Pelacakan riwayat penempatan kerja dan magang secara rapi.",
      ],
      stack: ["Excel VBA", "Automation", "Data Management"],
    },
    chatbot: {
      tag: "PYTHON WEB API",
      title: "Chatbot Web Interaktif",
      desc: "Asisten virtual berbasis web yang dibangun menggunakan backend Python Flask REST API dan antarmuka chat responsif.",
      points: [
        "Pembangunan endpoint RESTful JSON menggunakan Python Flask.",
        "Antarmuka percakapan web yang responsif dan interaktif.",
        "Struktur routing modular sehingga mudah dikembangkan dan di-deploy.",
      ],
      stack: ["Python", "Flask", "HTML", "CSS", "JavaScript"],
    },
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ==================== SCROLL REVEAL ANIMATION ==================== */
  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal-on-scroll");
    if (targets.length === 0) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    targets.forEach((el, index) => {
      el.style.transitionDelay = `${Math.min(index * 70, 350)}ms`;
      observer.observe(el);
    });
  }

  /* ==================== HALL OF FAME FILTER & MODAL ==================== */
  const hofFilterBtns = document.querySelectorAll(".hof-filter-btn");
  const hofGithubSection = document.getElementById("hof-github-section");
  const projectModal = document.getElementById("project-modal");
  const closeProjectModalBtn = document.getElementById("close-project-modal");
  const hofCards = document.querySelectorAll(".hof-card[data-project]");

  if (hofFilterBtns.length > 0) {
    hofFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.hofFilter;
        hofFilterBtns.forEach((b) => b.classList.toggle("active", b === btn));

        hofCards.forEach((card) => {
          const match = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !match);
          if (match) card.classList.add("is-visible");
        });

        if (hofGithubSection) {
          const showGithub = filter === "all" || filter === "web";
          hofGithubSection.classList.toggle("is-hidden", !showGithub);
          if (showGithub) {
            hofGithubSection.querySelectorAll(".reveal-on-scroll").forEach((el) => {
              el.classList.add("is-visible");
            });
          }
        }
      });
    });
  }

  if (projectModal && hofCards.length > 0) {
    hofCards.forEach((card) => {
      card.addEventListener("click", (e) => {
        e.preventDefault();
        const data = projectDetails[card.dataset.project];
        if (!data) return;

        document.getElementById("project-modal-tag").textContent = data.tag;
        document.getElementById("project-modal-title").textContent = data.title;
        document.getElementById("project-modal-desc").textContent = data.desc;
        document.getElementById("project-modal-points").innerHTML = data.points
          .map((pt) => `<li>${escapeHtml(pt)}</li>`)
          .join("");
        document.getElementById("project-modal-stack").innerHTML = data.stack
          .map((s) => `<span class="skill-tag">${escapeHtml(s)}</span>`)
          .join("");

        projectModal.classList.add("open");
      });
    });

    if (closeProjectModalBtn) {
      closeProjectModalBtn.addEventListener("click", () => {
        projectModal.classList.remove("open");
      });
    }

    projectModal.addEventListener("click", (e) => {
      if (e.target === projectModal) {
        projectModal.classList.remove("open");
      }
    });
  }

  /* ==================== CERTIFICATES GALLERY & LIGHTBOX ==================== */
  const certGrid = document.getElementById("cert-grid");
  const certLightbox = document.getElementById("cert-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxIssuer = document.getElementById("lightbox-issuer");
  const closeLightboxBtn = document.getElementById("close-lightbox-btn");


  let activeCertId = null;

  function loadCertificates() {
    return [...defaultCertificates];
  }

  function openLightbox(certId) {
    const certs = loadCertificates();
    const cert = certs.find((c) => c.id === certId);
    if (!cert || !certLightbox) return;

    activeCertId = cert.id;
    lightboxImg.src = cert.image;
    lightboxImg.alt = cert.title;
    lightboxTitle.textContent = cert.title;
    lightboxIssuer.textContent = cert.issuer;
    certLightbox.classList.add("open");
  }

  function renderCertificates() {
    if (!certGrid) return;
    const certs = loadCertificates();
    certGrid.innerHTML = certs.length ? "" : "<p>Scan sertifikat akan segera ditambahkan.</p>";

    certs.forEach((cert, idx) => {
      const card = document.createElement("div");
      card.className = "cert-card animate-in";
      card.style.animationDelay = `${Math.min(idx * 90, 360)}ms`;
      card.innerHTML = `
        <img src="${escapeHtml(cert.image)}" alt="${escapeHtml(cert.title)}" />
        <h3>${escapeHtml(cert.title)}</h3>
        <span>Klik untuk melihat sertifikat</span>
      `;
      card.addEventListener("click", () => openLightbox(cert.id));
      certGrid.appendChild(card);
    });
  }

  if (certGrid) {
    renderCertificates();
  }

  if (closeLightboxBtn && certLightbox) {
    closeLightboxBtn.addEventListener("click", () => certLightbox.classList.remove("open"));
    certLightbox.addEventListener("click", (e) => {
      if (e.target === certLightbox) {
        certLightbox.classList.remove("open");
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal.open").forEach((m) => m.classList.remove("open"));
    }
  });

  initScrollReveal();
})();
