import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, PageHead, RefsBox, type RefLink } from "@/components/ui";

interface MandiriDetail {
  title: string;
  description: string;
  scheduleAndFee: string;
  requirements: string;
  selmaHref: string;
  sources: RefLink[];
}

const MANDIRI_PAGES: Record<string, MandiriDetail> = {
  "mandiri-prestasi": {
    title: "SMUB Prestasi + Rapor",
    description:
      "Seleksi untuk program S1 dan Vokasi D3/D4. Sertifikat prestasi akademik dan/atau nonakademik merupakan komponen utama, sedangkan nilai rapor kelas X–XII menjadi komponen pendukung.",
    scheduleAndFee:
      "Pendaftaran: April–Mei 2027; pengumuman: Mei–Juni 2027. Biaya yang tercantum pada halaman 2027 adalah Rp500.000.",
    requirements:
      "Siapkan identitas dan data sekolah, nilai rapor, serta sertifikat prestasi yang akan diajukan. Pastikan prestasi sesuai ketentuan dan cek program studi yang dibuka pada pengumuman.",
    selmaHref: "https://selma.ub.ac.id/smub-prestasi/",
    sources: [
      { label: "SELMA UB – SMUB Prestasi + Rapor", href: "https://selma.ub.ac.id/smub-prestasi/" },
      { label: "SELMA UB – daftar program studi dan persyaratan", href: "https://selma.ub.ac.id/program-studi-sarjana-universitas-brawijaya/" },
      { label: "Admisi UB", href: "https://admisi.ub.ac.id/" },
    ],
  },
  "mandiri-rapor": {
    title: "SMUB Nilai Rapor",
    description:
      "Seleksi untuk program S1 dan Vokasi D3/D4 dengan nilai rapor sebagai komponen utama dan sertifikat prestasi akademik/nonakademik sebagai komponen tambahan.",
    scheduleAndFee:
      "Pendaftaran: April–Mei 2027; pengumuman: Mei–Juni 2027. Halaman SELMA menampilkan biaya pendaftaran Rp500.000 pada bagian biaya tahun 2026; cek pengumuman biaya 2027 sebelum membayar.",
    requirements:
      "Masukkan seluruh nilai pengetahuan pada lima semester (kelas X semester 1–2, kelas XI semester 1–2, kelas XII semester 1). Peserta dapat mengisi hingga tiga prestasi terbaik jika ada.",
    selmaHref: "https://selma.ub.ac.id/smub-nilai-rapor/",
    sources: [
      { label: "SELMA UB – SMUB Nilai Rapor", href: "https://selma.ub.ac.id/smub-nilai-rapor/" },
      { label: "SELMA UB – daftar program studi dan persyaratan", href: "https://selma.ub.ac.id/program-studi-sarjana-universitas-brawijaya/" },
      { label: "Admisi UB", href: "https://admisi.ub.ac.id/" },
    ],
  },
  "mandiri-utbk": {
    title: "SMUB Nilai UTBK",
    description:
      "Seleksi mandiri menggunakan nilai SNBT-UTBK, dengan ketentuan tambahan yang dicantumkan pada pengumuman UB. Halaman yang tersedia memuat pengumuman tahun akademik 2026/2027, sehingga detailnya bukan jadwal 2027.",
    scheduleAndFee:
      "Jadwal 2026 yang tercantum: pendaftaran 1–20 Juni 2026, finalisasi sampai 22 Juni, pengumuman 7 Juli 2026. Jadwal 2027 belum dapat dipastikan dari pengumuman tersebut.",
    requirements:
      "Pada pengumuman 2026, peserta harus mengikuti UTBK tahun berjalan, memiliki NISN terdaftar, dan memenuhi ketentuan nilai rapor rata-rata minimal 75 pada semester 1–5. Jangan menganggap ketentuan/tanggal ini otomatis berlaku untuk 2027 sebelum pengumuman baru terbit.",
    selmaHref: "https://selma.ub.ac.id/smub-nilai-utbk-2/",
    sources: [
      { label: "SELMA UB – SMUB Nilai UTBK", href: "https://selma.ub.ac.id/smub-nilai-utbk-2/" },
      { label: "SELMA UB – daftar program studi dan persyaratan", href: "https://selma.ub.ac.id/program-studi-sarjana-universitas-brawijaya/" },
      { label: "Admisi UB", href: "https://admisi.ub.ac.id/" },
    ],
  },
  "mandiri-smpd": {
    title: "Seleksi Mandiri Penyandang Disabilitas (SMPD)",
    description:
      "Jalur bagi calon mahasiswa penyandang disabilitas yang memiliki kapabilitas sesuai program studi. Rangkaian seleksi meliputi administrasi, tes kesiapan kuliah dan literasi digital, serta wawancara/verifikasi.",
    scheduleAndFee:
      "Pendaftaran April–Mei 2027; briefing Mei; tes dan wawancara Juni; pengumuman Juni 2027.",
    requirements:
      "Persyaratan umum yang tercantum: WNI, penyandang disabilitas, lulusan SMA/SMK/MA/SMALB atau sederajat tahun 2025–2027, memiliki NISN terdaftar NPSN, dan dokumen kelulusan sesuai status kelulusan. Periksa persyaratan dokumen dan kesesuaian prodi secara langsung di SELMA.",
    selmaHref: "https://selma.ub.ac.id/smpd/",
    sources: [
      { label: "SELMA UB – Seleksi Mandiri Penyandang Disabilitas (SMPD)", href: "https://selma.ub.ac.id/smpd/" },
      { label: "SELMA UB – daftar program studi dan persyaratan", href: "https://selma.ub.ac.id/program-studi-sarjana-universitas-brawijaya/" },
      { label: "Admisi UB", href: "https://admisi.ub.ac.id/" },
    ],
  },
  "mandiri-iup": {
    title: "International Undergraduate Program (IUP)",
    description:
      "IUP merupakan jalur program sarjana internasional dengan ketentuan dan kalender seleksi tersendiri. Detail intake, program studi, persyaratan bahasa Inggris, dan metode seleksi harus mengikuti pengumuman IUP terbaru.",
    scheduleAndFee:
      "Jadwal IUP 2027 yang terperinci belum dapat dipastikan dari halaman yang berhasil diverifikasi pada saat penyusunan. Jadwal 2026 tidak boleh dipakai sebagai jadwal 2027.",
    requirements:
      "Periksa syarat akademik, kemampuan bahasa Inggris, dokumen, dan tahapan seleksi pada halaman IUP resmi sebelum mendaftar.",
    selmaHref: "https://selma.ub.ac.id/",
    sources: [
      { label: "SELMA UB – International Undergraduate Program (IUP)", href: "https://selma.ub.ac.id/iup2026/" },
      { label: "SELMA UB – daftar program studi dan persyaratan", href: "https://selma.ub.ac.id/program-studi-sarjana-universitas-brawijaya/" },
      { label: "Admisi UB", href: "https://admisi.ub.ac.id/" },
    ],
  },
  "mandiri-vokasi": {
    title: "SMPV / PSDKU Kediri dan Vokasi",
    description:
      "Jalur untuk program diploma/vokasi dan/atau program studi PSDKU Kediri. Program studi, persyaratan, dan mekanisme seleksi mengikuti pengumuman penerimaan pada tahun berjalan.",
    scheduleAndFee:
      "Kalender rinci jalur SMPV 2027 perlu diperiksa pada pengumuman terbaru SELMA. Jangan memakai tanggal perpanjangan 2026 sebagai tanggal 2027.",
    requirements:
      "Cek jenjang program, lokasi perkuliahan, syarat buta warna/disabilitas, dokumen kelulusan, dan pilihan program studi. Persyaratan setiap prodi dapat berbeda.",
    selmaHref: "https://selma.ub.ac.id/",
    sources: [
      { label: "SELMA UB – SMPV / PSDKU Kediri dan Vokasi", href: "https://selma.ub.ac.id/smpv/" },
      { label: "SELMA UB – daftar program studi dan persyaratan", href: "https://selma.ub.ac.id/daftar-program-studi-diploma-dan-persyaratan/" },
      { label: "Admisi UB", href: "https://admisi.ub.ac.id/" },
    ],
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(MANDIRI_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = MANDIRI_PAGES[slug];
  return {
    title: page?.title,
    description: "Panduan informasi penerimaan mahasiswa baru Universitas Brawijaya.",
  };
}

export default async function MandiriDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = MANDIRI_PAGES[slug];
  if (!page) notFound();

  return (
    <>
      <PageHead
        tone="gold"
        backHref="/mandiri"
        backLabel="Kembali ke pilihan jalur mandiri"
        eyebrow="jalur Mandiri UB"
        title={page.title}
        description={page.description}
      />
      <main className="max-w-[1120px] mx-auto px-4 py-7 sm:px-6 sm:py-9 md:px-10 md:py-11">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div className="card-brutal bg-white rounded-2xl p-5 sm:p-6">
            <h3 className="mt-0 mb-2.5 text-navy font-bold text-lg sm:text-xl">
              Jadwal dan biaya
            </h3>
            <p className="m-0 text-sm sm:text-base">{page.scheduleAndFee}</p>
          </div>
          <div className="card-brutal bg-white rounded-2xl p-5 sm:p-6">
            <h3 className="mt-0 mb-2.5 text-navy font-bold text-lg sm:text-xl">
              Persyaratan dan berkas
            </h3>
            <p className="m-0 text-sm sm:text-base">{page.requirements}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
          <a
            className="inline-block bg-navy text-white border-2 border-navy px-5 py-2.5 rounded-full no-underline font-bold text-sm sm:text-base shadow-[3px_3px_0_#f78c6b] hover:-translate-y-0.5 transition-transform"
            href={page.selmaHref}
          >
            Buka pengumuman SELMA UB
          </a>
          <a
            className="inline-block bg-white text-navy border-2 border-navy px-5 py-2.5 rounded-full no-underline font-bold text-sm sm:text-base shadow-[3px_3px_0_#102a43] hover:-translate-y-0.5 transition-transform"
            href="https://admisi.ub.ac.id/"
          >
            Portal Admisi UB
          </a>
          <Link href="/mandiri" className="text-sm sm:text-base font-bold underline hover:opacity-80 py-1.5">
            Kembali ke pilihan jalur mandiri
          </Link>
        </div>

        <RefsBox title="Sumber" items={page.sources} />
      </main>
      <Footer />
    </>
  );
}
