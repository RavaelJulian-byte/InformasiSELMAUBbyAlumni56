import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead, RefsBox, type RefLink } from "@/components/ui";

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
      "Jalur mandiri untuk S1 dan Vokasi (D3/D4) yang menilai sertifikat prestasi akademik/nonakademik sebagai poin utama, ditambah nilai rapor kelas X–XII.",
    scheduleAndFee:
      "Pendaftaran: April–Mei 2027; pengumuman: Mei–Juni 2027. Biaya pendaftaran yang tercantum di laman 2027 sebesar Rp500.000.",
    requirements:
      "Siapkan data diri dan sekolah, nilai rapor, serta sertifikat prestasi terbaikmu. Pastikan jenis prestasinya diakui dan prodi incaranmu dibuka di jalur ini.",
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
      "Jalur mandiri untuk S1 dan Vokasi (D3/D4) yang menjadikan nilai rapor sebagai penilaian utama, dengan sertifikat prestasi sebagai nilai tambah.",
    scheduleAndFee:
      "Pendaftaran: April–Mei 2027; pengumuman: Mei–Juni 2027. Di laman SELMA tercantum biaya Rp500.000 untuk periode 2026; pastikan cek tarif 2027 sebelum membayar.",
    requirements:
      "Input seluruh nilai pengetahuan selama 5 semester (kelas X smt 1–2, XI smt 1–2, XII smt 1). Kalau punya sertifikat prestasi, kamu bisa unggah maksimal tiga yang terbaik.",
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
      "Seleksi mandiri memakai skor UTBK-SNBT plus syarat tambahan dari UB. Laman SELMA yang tersedia saat ini masih memuat pengumuman 2026/2027, jadi jadwal resminya untuk 2027 masih menunggu pembaruan.",
    scheduleAndFee:
      "Sebagai gambaran dari jadwal 2026: pendaftaran 1–20 Juni, finalisasi sampai 22 Juni, pengumuman 7 Juli. Tanggal pasti untuk 2027 belum dirilis.",
    requirements:
      "Mengacu aturan 2026, peserta wajib ikut UTBK tahun berjalan, punya NISN terdaftar, dan rata-rata rapor semester 1–5 minimal 75. Tetap tunggu pengumuman resmi 2027 untuk kepastiannya.",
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
      "Jalur khusus untuk calon mahasiswa penyandang disabilitas sesuai kemampuan di prodi pilihan. Tahapannya meliputi seleksi berkas, tes kesiapan kuliah & literasi digital, serta wawancara.",
    scheduleAndFee:
      "Pendaftaran April–Mei 2027; briefing Mei; tes & wawancara Juni; pengumuman Juni 2027.",
    requirements:
      "Syarat umum: WNI penyandang disabilitas, lulusan SMA/SMK/MA/SMALB atau sederajat tahun 2025–2027, dan punya NISN terdaftar NPSN. Cek daftar prodi yang sesuai langsung di SELMA UB.",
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
      "Program sarjana kelas internasional dengan jadwal dan aturan seleksi tersendiri. Pilihan prodi, syarat bahasa Inggris, dan jadwal tiap intake mengikuti pengumuman resmi IUP terbaru.",
    scheduleAndFee:
      "Jadwal rinci IUP 2027 belum dirilis resmi saat panduan ini disusun—pantau terus laman IUP SELMA UB dan jangan hanya berpatokan pada tanggal 2026.",
    requirements:
      "Pastikan kamu cek syarat akademik, skor kemampuan bahasa Inggris (TOEFL/IELTS/setara), dokumen, serta tahapan tes di halaman resmi IUP sebelum mendaftar.",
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
      "Jalur masuk untuk program diploma/vokasi serta program studi UB kampus Kediri (PSDKU). Prodi yang dibuka dan mekanisme seleksinya mengikuti pengumuman tahun berjalan.",
    scheduleAndFee:
      "Tanggal resmi SMPV 2027 masih menunggu pengumuman SELMA UB, jadi jangan jadikan jadwal perpanjangan tahun 2026 sebagai patokan pasti.",
    requirements:
      "Perhatikan jenjang (D3/D4), lokasi kampus (Malang atau Kediri), syarat bebas buta warna/disabilitas, serta berkas kelulusan tiap prodi.",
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
        eyebrow="Jalur Mandiri UB"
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
            target="_blank"
            rel="noopener noreferrer"
          >
            Buka pengumuman SELMA UB
          </a>
          <a
            className="inline-block bg-white text-navy border-2 border-navy px-5 py-2.5 rounded-full no-underline font-bold text-sm sm:text-base shadow-[3px_3px_0_#102a43] hover:-translate-y-0.5 transition-transform"
            href="https://admisi.ub.ac.id/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Portal Admisi UB
          </a>
          <Link href="/mandiri" className="text-sm sm:text-base font-bold underline hover:opacity-80 py-1.5">
            Kembali ke pilihan jalur mandiri
          </Link>
        </div>

        <RefsBox title="Sumber" items={page.sources} />
      </main>
    </>
  );
}
