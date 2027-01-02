import type { Metadata } from "next";
import Link from "next/link";
import { Notice, PageHead, RefsBox } from "@/components/ui";

export const metadata: Metadata = {
  title: "Mandiri UB",
  description: "Panduan informasi penerimaan mahasiswa baru Universitas Brawijaya.",
};

const mandiriTracks = [
  {
    title: "SMUB Prestasi + Rapor",
    description: "Mengutamakan sertifikat prestasi akademik/nonakademik, dibantu nilai rapor sebagai pelengkap.",
    href: "/mandiri-prestasi",
    cta: "Lihat syaratnya",
  },
  {
    title: "SMUB Nilai Rapor",
    description: "Mengandalkan nilai rapor lima semester, plus prestasi tambahan kalau punya.",
    href: "/mandiri-rapor",
    cta: "Lihat syaratnya",
  },
  {
    title: "SMUB Nilai UTBK",
    description: "Seleksi memakai skor UTBK-SNBT sesuai ketentuan pendaftaran tahun berjalan.",
    href: "/mandiri-utbk",
    cta: "Lihat syaratnya",
  },
  {
    title: "SMPD",
    description: "Jalur khusus bagi calon mahasiswa penyandang disabilitas.",
    href: "/mandiri-smpd",
    cta: "Lihat syaratnya",
  },
  {
    title: "IUP",
    description: "Kelas internasional (International Undergraduate Program) dengan jadwal seleksi terpisah.",
    href: "/mandiri-iup",
    cta: "Lihat infonya",
  },
  {
    title: "SMPV / PSDKU Kediri dan Vokasi",
    description: "Jalur khusus program diploma/vokasi serta kampus UB di Kediri.",
    href: "/mandiri-vokasi",
    cta: "Lihat infonya",
  },
];

export default function MandiriPage() {
  return (
    <>
      <PageHead
        tone="gold"
        eyebrow="Seleksi Mandiri Universitas Brawijaya"
        title="Mandiri UB 2027"
        description="UB membuka beberapa skema seleksi mandiri. Syarat, tahapan, dan daftar prodi yang dibuka berbeda di setiap jalurnya."
      />

      <main className="max-w-[1120px] mx-auto px-4 py-7 sm:px-6 sm:py-9 md:px-10 md:py-11">
        <Notice className="mb-6">
          Setiap jalur mandiri punya aturan sendiri—jangan disamakan. Buka halaman masing-masing jalur dan cek syarat prodi, termasuk ketentuan kesehatan, bebas buta warna, dan disabilitas.
        </Notice>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-[18px]">
          {mandiriTracks.map((track) => (
            <article
              key={track.href}
              className="card-brutal bg-white rounded-2xl p-5 sm:p-[22px] flex flex-col justify-between"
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
                  className="inline-block bg-navy text-white border-2 border-navy px-4 py-2 rounded-full no-underline font-bold text-xs sm:text-sm hover:opacity-90"
                >
                  {track.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 card-brutal bg-white rounded-2xl p-5 sm:p-6">
          <h2 className="mt-0 mb-3 text-navy font-bold text-lg sm:text-xl">
            Yang wajib kamu cek di semua jalur mandiri
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base m-0">
            <li>Pastikan prodi incaranmu memang dibuka di jalur yang mau kamu pilih.</li>
            <li>Cek syarat kesehatan, bebas buta warna, atau ketentuan khusus tiap prodi.</li>
            <li>Siapkan dokumen dan format unggahan sesuai aturan tahun berjalan.</li>
            <li>Cek ulang biaya pendaftaran serta IPI/UKT terbaru—jangan cuma berpatokan pada info tahun lalu.</li>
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
    </>
  );
}
