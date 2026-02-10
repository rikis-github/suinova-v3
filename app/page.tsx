"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { label: "Profil", href: "#profil" },
  { label: "Visi & Misi", href: "#visi" },
  { label: "Layanan", href: "#layanan" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Proses", href: "#proses" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Legalitas", href: "#legalitas" },
  { label: "Kontak", href: "#kontak" }
];

const stats = [
  { value: "18+", label: "Tahun pengalaman proyek B2B" },
  { value: "240+", label: "Kontrak aktif multi-industri" },
  { value: "98%", label: "Kepatuhan SLA & audit" },
  { value: "A+", label: "Rating kelayakan vendor" }
];

const keyFacts = [
  "Tim ahli lintas disiplin dengan sertifikasi nasional",
  "Proses kerja berbasis data dan governance ketat",
  "Kemitraan strategis dengan prinsipal global",
  "Komitmen keberlanjutan & kepatuhan regulasi"
];

const services = [
  {
    title: "Strategic Advisory",
    desc: "Perumusan strategi korporat, studi kelayakan, dan roadmap implementasi berbasis KPI yang terukur."
  },
  {
    title: "Operational Excellence",
    desc: "Optimalisasi proses, standardisasi SOP, dan penguatan kontrol untuk meningkatkan efisiensi operasional."
  },
  {
    title: "Supply & Procurement",
    desc: "Manajemen pengadaan, tender, dan vendor assessment dengan fokus transparansi serta akuntabilitas."
  },
  {
    title: "Risk & Compliance",
    desc: "Audit kepatuhan, manajemen risiko, serta dokumentasi legalitas yang siap due diligence."
  },
  {
    title: "Digital Transformation",
    desc: "Modernisasi sistem dan integrasi data untuk memastikan visibilitas serta pelaporan real-time."
  },
  {
    title: "People Development",
    desc: "Pelatihan eksekutif, governance leadership, dan program sertifikasi profesional."
  }
];

const advantages = [
  {
    title: "Governance Terkawal",
    metric: "ISO 9001 & 27001 Ready",
    desc: "Kerangka kerja tata kelola mengikuti praktik terbaik untuk menjaga mutu dan keamanan data."
  },
  {
    title: "Kapabilitas Terukur",
    metric: "Dashboard KPI 24/7",
    desc: "Seluruh progres layanan dipantau dan dilaporkan secara berkala dengan indikator performa yang jelas."
  },
  {
    title: "Transparansi Finansial",
    metric: "Skema biaya terbuka",
    desc: "Rincian biaya, scope, dan deliverables disusun sejak awal untuk mencegah risiko biaya tersembunyi."
  },
  {
    title: "Manajemen Risiko",
    metric: "BCP & DR Plan",
    desc: "Rencana kesinambungan bisnis memastikan layanan tetap stabil dalam kondisi krisis."
  }
];

const processSteps = [
  {
    title: "Discovery & Alignment",
    desc: "Pemahaman kebutuhan bisnis, baseline data, serta kesepakatan KPI dan SLA."
  },
  {
    title: "Design & Planning",
    desc: "Perumusan strategi, rencana kerja terperinci, serta rencana mitigasi risiko."
  },
  {
    title: "Execution & Governance",
    desc: "Implementasi terkontrol dengan review rutin, pelaporan mingguan, dan manajemen perubahan."
  },
  {
    title: "Assurance & Improvement",
    desc: "Audit hasil, evaluasi dampak, dan continuous improvement berbasis data."
  }
];

const clientHighlights = [
  "Konstruksi & Infrastruktur",
  "Manufaktur & Industri Berat",
  "Energi & Utilitas",
  "Logistik & Supply Chain",
  "Keuangan & Asuransi",
  "Teknologi & Telekomunikasi"
];

const legalities = [
  {
    title: "NIB & NPWP Terverifikasi",
    desc: "Dokumen legalitas perusahaan aktif dan tervalidasi sesuai regulasi yang berlaku."
  },
  {
    title: "ISO 9001:2015",
    desc: "Sistem manajemen mutu yang terdokumentasi dan diaudit berkala."
  },
  {
    title: "ISO 27001:2022",
    desc: "Keamanan informasi terjaga dengan kontrol dan kebijakan yang terstruktur."
  },
  {
    title: "SMK3 & K3L",
    desc: "Kepatuhan keselamatan kerja dan lingkungan sesuai standar nasional."
  }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -10% 0px"
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const container = "mx-auto w-full max-w-6xl px-6";

  return (
    <div className="bg-mist text-ink">
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-ink/10 bg-white/85 backdrop-blur">
        <div className={`${container} flex h-16 items-center justify-between`}>
          <a href="#beranda" className="text-sm font-semibold uppercase tracking-[0.2em] text-ink">
            Northgate Advisory
          </a>
          <div className="hidden items-center gap-6 text-sm font-medium text-ink/70 lg:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-ink">
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              className="rounded-full bg-ink px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-soft"
            >
              Jadwalkan Diskusi
            </a>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            Menu
          </button>
        </div>
        <div
          id="mobile-menu"
          className={`lg:hidden ${menuOpen ? "max-h-[480px]" : "max-h-0"} overflow-hidden border-t border-ink/10 bg-white/95 transition-all duration-300`}
        >
          <div className={`${container} flex flex-col gap-4 py-6 text-sm font-medium text-ink/80`}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="transition hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setMenuOpen(false)}
              className="w-fit rounded-full bg-ink px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              Jadwalkan Diskusi
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        <section
          id="beranda"
          className="relative overflow-hidden bg-hero bg-cover bg-center text-white"
        >
          <div className="absolute inset-0 bg-grid bg-[length:36px_36px] opacity-40" />
          <div className={`${container} relative grid gap-12 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center`}>
            <div className="space-y-6 reveal" data-reveal>
              <span className="eyebrow">Corporate Authority Profile</span>
              <h1 className="text-4xl font-display tracking-tight text-white md:text-5xl">
                Mitra strategis yang mengubah data menjadi keputusan bisnis yang kredibel.
              </h1>
              <p className="text-lg text-white/80">
                Kami membantu perusahaan B2B, vendor, dan konsultan membangun sistem kerja yang
                terstruktur, patuh regulasi, dan dapat dipertanggungjawabkan pada setiap tahap
                pengadaan maupun kerja sama strategis.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#profil"
                  className="rounded-full bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink shadow-gold"
                >
                  Lihat Profil
                </a>
                <a
                  href="#kontak"
                  className="rounded-full border border-white/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white"
                >
                  Konsultasi Awal
                </a>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`stat-card bg-white/10 text-white ${index % 2 === 0 ? "reveal-delay-1" : "reveal-delay-2"} reveal`}
                    data-reveal
                  >
                    <div className="text-2xl font-semibold text-white">{stat.value}</div>
                    <div className="mt-2 text-sm text-white/70">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 reveal" data-reveal>
              <div className="outline-card border-white/20 bg-white/10 text-white backdrop-blur">
                <h2 className="text-xl font-display">Ringkasan Kredibilitas</h2>
                <p className="mt-3 text-sm text-white/75">
                  Portofolio kami mencakup proyek strategis nasional, audit kepatuhan vendor, serta
                  transformasi operasional berskala besar. Seluruh output diverifikasi dengan
                  standar audit internal.
                </p>
                <div className="mt-6 space-y-3 text-sm text-white/70">
                  {keyFacts.map((fact) => (
                    <div key={fact} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-gold" />
                      <span>{fact}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="card bg-white/95 text-ink">
                  <div className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/60">
                    Coverage
                  </div>
                  <div className="mt-3 text-lg font-display">Nasional & Regional</div>
                  <p className="mt-2 text-sm text-ink/70">
                    12 kota utama dengan dukungan mitra lokal tersertifikasi.
                  </p>
                </div>
                <div className="card bg-white/95 text-ink">
                  <div className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/60">
                    Assurance
                  </div>
                  <div className="mt-3 text-lg font-display">Audit Trail Lengkap</div>
                  <p className="mt-2 text-sm text-ink/70">
                    Setiap proses terdokumentasi, siap untuk evaluasi dan pengawasan regulator.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="profil" className="scroll-mt-24 py-20">
          <div className={`${container} grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center`}>
            <div className="space-y-5 reveal" data-reveal>
              <span className="eyebrow">Profil Perusahaan</span>
              <h2 className="section-title">Identitas korporat yang dibangun di atas reputasi dan tata kelola.</h2>
              <p className="text-base text-ink/70">
                Northgate Advisory adalah mitra strategis untuk organisasi yang membutuhkan
                kejelasan proses, ketepatan data, dan kepastian kepatuhan. Kami memadukan keahlian
                teknis, manajerial, dan legal untuk memastikan setiap kerja sama memiliki dasar
                yang kuat serta siap diuji secara formal.
              </p>
            </div>
            <div className="grid gap-4 reveal" data-reveal>
              {keyFacts.map((fact, index) => (
                <div key={fact} className={`card ${index === 0 ? "reveal-delay-1" : index === 1 ? "reveal-delay-2" : "reveal-delay-3"} reveal`} data-reveal>
                  <div className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/50">
                    Bukti Kapabilitas
                  </div>
                  <p className="mt-3 text-base text-ink/80">{fact}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="visi" className="scroll-mt-24 bg-white py-20">
          <div className={`${container} grid gap-8 lg:grid-cols-2`}>
            <div className="space-y-4 reveal" data-reveal>
              <span className="eyebrow">Visi</span>
              <h2 className="section-title">Menjadi standar rujukan tata kelola layanan profesional.</h2>
              <p className="text-base text-ink/70">
                Visi kami adalah membangun ekosistem kerja sama bisnis yang transparan, akuntabel,
                dan berorientasi keberlanjutan untuk industri B2B di Indonesia.
              </p>
            </div>
            <div className="space-y-4 reveal" data-reveal>
              <span className="eyebrow">Misi</span>
              <div className="card">
                <ul className="space-y-3 text-sm text-ink/70">
                  <li>Memastikan setiap proyek memiliki kerangka kerja terukur.</li>
                  <li>Menyediakan dokumentasi legal dan teknis yang lengkap.</li>
                  <li>Membangun kapabilitas klien melalui transfer knowledge.</li>
                  <li>Menjaga keberlanjutan dengan prinsip kepatuhan dan ESG.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="layanan" className="scroll-mt-24 py-20">
          <div className={`${container} space-y-12`}>
            <div className="space-y-4 reveal" data-reveal>
              <span className="eyebrow">Layanan Utama</span>
              <h2 className="section-title">Portofolio layanan end-to-end untuk kebutuhan strategis.</h2>
              <p className="text-base text-ink/70">
                Setiap layanan dirancang dengan pendekatan berbasis data dan governance untuk
                memastikan output yang dapat dipertanggungjawabkan.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 reveal" data-reveal>
              {services.map((service, index) => (
                <div key={service.title} className={`card reveal ${index % 2 === 0 ? "reveal-delay-1" : "reveal-delay-2"}`} data-reveal>
                  <h3 className="text-lg font-semibold text-ink">{service.title}</h3>
                  <p className="mt-3 text-sm text-ink/70">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="keunggulan" className="scroll-mt-24 bg-white py-20">
          <div className={`${container} space-y-12`}>
            <div className="space-y-4 reveal" data-reveal>
              <span className="eyebrow">Keunggulan Kompetitif</span>
              <h2 className="section-title">Kredibilitas terstruktur yang memperkuat posisi vendor.</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {advantages.map((item, index) => (
                <div key={item.title} className={`outline-card reveal ${index % 2 === 0 ? "reveal-delay-1" : "reveal-delay-2"}`} data-reveal>
                  <div className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
                    {item.metric}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm text-ink/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="proses" className="scroll-mt-24 py-20">
          <div className={`${container} space-y-12`}>
            <div className="space-y-4 reveal" data-reveal>
              <span className="eyebrow">Proses Kerja</span>
              <h2 className="section-title">Transparan, terukur, dan terdokumentasi di setiap fase.</h2>
            </div>
            <div className="grid gap-6 lg:grid-cols-4 reveal" data-reveal>
              {processSteps.map((step, index) => (
                <div key={step.title} className={`card reveal ${index === 0 ? "reveal-delay-1" : index === 1 ? "reveal-delay-2" : "reveal-delay-3"}`} data-reveal>
                  <div className="text-3xl font-display text-gold">0{index + 1}</div>
                  <h3 className="mt-3 text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm text-ink/70">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pengalaman" className="scroll-mt-24 bg-white py-20">
          <div className={`${container} grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center`}>
            <div className="space-y-6 reveal" data-reveal>
              <span className="eyebrow">Pengalaman & Klien</span>
              <h2 className="section-title">Rekam jejak di proyek strategis lintas sektor.</h2>
              <p className="text-base text-ink/70">
                Tim kami dipercaya menangani proyek transformasi dan audit vendor pada organisasi
                berskala nasional. Setiap engagement dilengkapi laporan resmi serta dokumentasi
                yang dapat digunakan untuk pengadaan maupun evaluasi internal.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {clientHighlights.map((client) => (
                  <div key={client} className="rounded-2xl border border-ink/10 bg-mist px-4 py-3 text-sm text-ink/70">
                    {client}
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4 reveal" data-reveal>
              <div className="card">
                <div className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
                  Case Highlight
                </div>
                <h3 className="mt-3 text-lg font-semibold text-ink">Program Vendor Assurance Nasional</h3>
                <p className="mt-2 text-sm text-ink/70">
                  Menyusun framework evaluasi vendor untuk 60+ mitra strategis, mengurangi risiko
                  kepatuhan sebesar 32% dan meningkatkan kecepatan approval hingga 45%.
                </p>
                <div className="mt-4 grid gap-3 text-sm text-ink/70">
                  <div className="flex items-center justify-between">
                    <span>Periode</span>
                    <span className="font-semibold text-ink">2022 - 2024</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Skala</span>
                    <span className="font-semibold text-ink">Multi-Region</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Deliverables</span>
                    <span className="font-semibold text-ink">Audit + SOP + Dashboard</span>
                  </div>
                </div>
              </div>
              <div className="card bg-ink text-white">
                <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                  Client Satisfaction
                </div>
                <div className="mt-3 text-3xl font-display">4.9 / 5.0</div>
                <p className="mt-2 text-sm text-white/70">
                  Berdasarkan 120+ feedback proyek yang disampaikan secara resmi melalui evaluasi
                  pasca implementasi.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="legalitas" className="scroll-mt-24 py-20">
          <div className={`${container} space-y-12`}>
            <div className="space-y-4 reveal" data-reveal>
              <span className="eyebrow">Legalitas & Kepatuhan</span>
              <h2 className="section-title">Dokumen pendukung yang siap audit dan tender.</h2>
              <p className="text-base text-ink/70">
                Legalitas perusahaan, sertifikasi mutu, serta dokumen pendukung telah melalui
                verifikasi berkala dan disiapkan untuk proses due diligence.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 reveal" data-reveal>
              {legalities.map((item, index) => (
                <div key={item.title} className={`card reveal ${index % 2 === 0 ? "reveal-delay-1" : "reveal-delay-2"}`} data-reveal>
                  <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm text-ink/70">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="card bg-ink text-white reveal" data-reveal>
              <div className="grid gap-6 md:grid-cols-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                    Dokumen Tambahan
                  </div>
                  <p className="mt-2 text-sm text-white/75">
                    Akta pendirian, laporan keuangan audit, dan surat referensi bank.
                  </p>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                    Standar Etika
                  </div>
                  <p className="mt-2 text-sm text-white/75">
                    Kebijakan anti gratifikasi, whistleblowing system, dan code of conduct.
                  </p>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                    Keamanan Data
                  </div>
                  <p className="mt-2 text-sm text-white/75">
                    Enkripsi data, kontrol akses berlapis, serta monitoring keamanan 24/7.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="kontak" className="scroll-mt-24 bg-ink py-20 text-white">
          <div className={`${container} grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center`}>
            <div className="space-y-5 reveal" data-reveal>
              <span className="eyebrow border-white/30 bg-white/10 text-white/80">Siap Kerja Sama</span>
              <h2 className="text-3xl font-display tracking-tight text-white md:text-4xl">
                Bangun kepercayaan stakeholder dengan profil korporat yang solid.
              </h2>
              <p className="text-base text-white/70">
                Tim kami siap membantu menyiapkan dokumen, presentasi, dan materi pendukung untuk
                proses tender, pengadaan, maupun kolaborasi strategis.
              </p>
            </div>
            <div className="card bg-white/10 text-white reveal" data-reveal>
              <div className="space-y-4 text-sm text-white/75">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                    Email
                  </div>
                  <div className="mt-2 text-base font-semibold text-white">contact@northgate.co.id</div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                    Telepon
                  </div>
                  <div className="mt-2 text-base font-semibold text-white">+62 21 8888 9900</div>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                    Kantor Pusat
                  </div>
                  <div className="mt-2 text-base font-semibold text-white">
                    The Authority Tower, SCBD - Jakarta
                  </div>
                </div>
                <a
                  href="mailto:contact@northgate.co.id"
                  className="mt-3 inline-flex w-fit rounded-full bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink"
                >
                  Kirim Permintaan Proposal
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink/10 bg-white py-10 text-sm text-ink/60">
        <div className={`${container} flex flex-col gap-4 text-center md:flex-row md:items-center md:justify-between md:text-left`}>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-ink">Northgate Advisory</div>
          <div>Corporate authority profile template untuk kebutuhan B2B dan vendor assurance.</div>
        </div>
      </footer>
    </div>
  );
}
