import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Notice, PageHead, RefsBox } from "@/components/ui";

export const metadata: Metadata = {
  title: "Mandiri UB",
  description: "Panduan informasi penerimaan mahasiswa baru Universitas Brawijaya.",
};

const mandiriTracks = [
  {
    title: "SMUB Prestasi + Rapor",
    description: "Prestasi akademik/nonakademik menjadi komponen utama, rapor sebagai pendukung.",
    href: "/mandiri-prestasi",
    cta: "Baca persyaratan",
  },
  {
    title: "SMUB Nilai Rapor",
    description: "Penilaian utama menggunakan nilai rapor lima semester, dengan prestasi sebagai komponen tambahan.",
    href: "/mandiri-rapor",
    cta: "Baca persyaratan",
  },
  {
    title: "SMUB Nilai UTBK",
    description: "Seleksi menggunakan nilai UTBK-SNBT sesuai pengumuman jalur.",
    href: "/mandiri-utbk",
    cta: "Baca persyaratan",
  },
  {
    title: "SMPD",
    description: "Jalur khusus calon mahasiswa penyandang disabilitas.",
    href: "/mandiri-smpd",
    cta: "Baca persyaratan",
  },
  {
    title: "IUP",
    description: "International Undergraduate Program dengan seleksi tersendiri.",
    href: "/mandiri-iup",
    cta: "Baca informasi",
  },
  {
    title: "SMPV / PSDKU Kediri dan Vokasi",
    description: "Jalur diploma/vokasi dan program di luar kampus utama.",
    href: "/mandiri-vokasi",
    cta: "Baca informasi",
  },
];

export default function MandiriPage() {
  return (
    <>
      <PageHead
        eyebrow="Seleksi mandiri Universitas Brawijaya"
        title="Mandiri UB 2027"
        description="UB memiliki beberapa skema seleksi mandiri. Persyaratan, proses seleksi, dan program studi yang tersedia berbeda pada setiap jalur."
      />

      <main className="max-w-[1120px] mx-auto px-4 py-7 sm:px-6 sm:py-9 md:px-8 md:py-11">
        <Notice className="mb-6">
          Jangan menyamakan semua jalur mandiri. Baca halaman masing-masing dan periksa persyaratan program studi, termasuk ketentuan kesehatan, buta warna, serta disabilitas.
        </Notice>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-[18px]">
          {mandiriTracks.map((track) => (
            <article
              key={track.href}
              className="bg-white border border-[#e1e9ef] rounded-2xl p-5 sm:p-[22px] shadow-[0_8px_25px_#102a430b] flex flex-col justify-between"
            >
              <div>
                <h3 className="mt-0 mb-2 text-navy font-bold text-lg sm:text-xl">
                  {track.title}
                </h3>
                <p className="text-sm sm:text-base mb-4">{track.description}</p>
              </div>
              <div>
                <Link
                  href={track.href}
                  className="inline-block bg-ub-blue text-white px-4 py-2.5 rounded-[9px] no-underline font-bold text-sm sm:text-base hover:opacity-95"
                >
                  {track.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 bg-white border border-[#e1e9ef] rounded-2xl p-5 sm:p-6 shadow-[0_8px_25px_#102a430b]">
          <h2 className="mt-0 mb-3 text-navy font-bold text-lg sm:text-xl">
            Hal yang wajib diperiksa di semua jalur mandiri
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base m-0">
            <li>Daftar program studi yang benar-benar dibuka pada jalur pilihan.</li>
            <li>Ketentuan kesehatan, buta warna, dan disabilitas sesuai program studi.</li>
            <li>Dokumen dan format unggahan sesuai pengumuman tahun berjalan.</li>
            <li>Biaya pendaftaran dan biaya pendidikan; jangan mengandalkan informasi tahun sebelumnya.</li>
          </ul>
        </div>

        <RefsBox
          title="Sumber utama"
          items={[
            { label: "SELMA UB – portal jalur masuk", href: "https://selma.ub.ac.id/" },
            { label: "Admisi UB – pendaftaran", href: "https://admisi.ub.ac.id/" },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}
