import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Notice, PageHead, RefsBox } from "@/components/ui";

export const metadata: Metadata = {
  title: "Timeline",
  description: "Panduan informasi penerimaan mahasiswa baru Universitas Brawijaya.",
};

interface TimelineEvent {
  time: string;
  title: string;
  paragraphs: string[];
  link?: {
    label: string;
    href: string;
    external?: boolean;
  };
}

const timelineEvents: TimelineEvent[] = [
  {
    time: "4 Januari–1 Februari 2027",
    title: "Pengisian PDSS",
    paragraphs: ["Sekolah mengisi dan memfinalisasi data PDSS."],
    link: { label: "Detail SNBP", href: "/snbp" },
  },
  {
    time: "13 Januari–16 Februari 2027",
    title: "Registrasi akun siswa SNPMB",
    paragraphs: ["Periode akun untuk peserta SNBP dan SNBT."],
    link: { label: "Portal SNPMB", href: "https://portal.snpmb.id/", external: true },
  },
  {
    time: "2–16 Februari 2027",
    title: "Pendaftaran SNBP",
    paragraphs: ["Peserta eligible melakukan pemilihan program studi."],
    link: { label: "Detail SNBP", href: "/snbp" },
  },
  {
    time: "16 Februari-5 April (Perkiraan berdasarkan tahun 2026)",
    title: "Pendaftaran IUP Intake I",
    paragraphs: ["Peserta yang ingin mengikuti program internasional bisa mendaftar disini."],
    link: { label: "Detail Mandiri UB", href: "/mandiri" },
  },
  {
    time: "30 Maret 2027",
    title: "Pengumuman SNBP",
    paragraphs: ["Hasil seleksi diumumkan melalui portal SNPMB."],
  },
  {
    time: "29 Maret–5 April 2027",
    title: "Pendaftaran UTBK-SNBT",
    paragraphs: ["Termasuk pembayaran hingga 6 April 2027."],
    link: { label: "Detail SNBT", href: "/snbt" },
  },
  {
    time: "17 April (Perkiraan berdasarkan tahun 2026)",
    title: "Pengumuman IUP Intake I",
    paragraphs: ["Hasil IUP Intake I diumumkan."],
  },
  {
    time: "20–29 April 2027",
    title: "Pelaksanaan UTBK",
    paragraphs: ["Peserta mengikuti ujian sesuai jadwal pada kartu peserta."],
  },
  {
    time: "April–Mei (Perkiraan berdasarkan tahun 2026)",
    title: "Rentang pendaftaran beberapa SMUB",
    paragraphs: [
      "IUP Intake II (Kelas Internasional): 21 April-27 Mei",
      "SMUB Nilai Rapor & Prestasi: 7-28 Mei",
      "SMUB Penyandang Disabilitas: 7-28 Mei",
    ],
    link: { label: "Detail Mandiri UB", href: "/mandiri" },
  },
  {
    time: "1 Juni 2027",
    title: "Pengumuman SNBT",
    paragraphs: ["Hasil UTBK-SNBT diumumkan."],
  },
  {
    time: "Juni (Perkiraan berdasarkan tahun 2026)",
    title: "Pengumuman beberapa jalur SMUB",
    paragraphs: [
      "IUP Intake II (Kelas Internasional): 6 Juni",
      "SMUB Nilai Rapor & Prestasi: 17 - 19 Juni",
      "SMUB Penyandang Disabilitas: 19 Juni",
    ],
    link: { label: "Cek detail jalur", href: "/mandiri" },
  },
  {
    time: "1-20 Juni (Perkiraan berdasarkan tahun 2026)",
    title: "Pendaftaran SMUB nilai UTBK",
    paragraphs: ["Seleksi mandiri UB menggunakan nilai UTBK-SNBT."],
    link: { label: "Detail Mandiri UB", href: "/mandiri" },
  },
  {
    time: "22 Juni-5 Juli (Perkiraan berdasarkan tahun 2026)",
    title: "Pendaftaran SM PSDKU Kediri & Vokasi",
    paragraphs: ["Jalur diploma/vokasi dan program di luar kampus utama."],
    link: { label: "Detail Mandiri UB", href: "/mandiri" },
  },
  {
    time: "3-7 Juli (Perkiraan berdasarkan tahun 2026)",
    title: "Pengumuman SMUB nilai UTBK",
    paragraphs: ["Hasil SMUB nilai UTBK diumumkan"],
  },
  {
    time: "13 Juli (Perkiraan berdasarkan tahun 2026)",
    title: "Pengumuman SM PSDKU Kediri & Vokasi",
    paragraphs: ["Hasil SM PSDKU Kediri & Vokasi diumumkan"],
  },
];

export default function TimelinePage() {
  return (
    <>
      <PageHead
        eyebrow="Rangkaian seleksi"
        title="Timeline Penerimaan 2027"
        description="Garis utama dibaca dari atas ke bawah. Setiap agenda bergantian bercabang ke kanan dan kiri sesuai urutan waktu."
      />

      <main className="max-w-[1120px] mx-auto px-4 py-7 sm:px-6 sm:py-9 md:px-8 md:py-11">
        <Notice>
          Tanggal nasional mengikuti SNPMB 2027. Jadwal mandiri UB yang masih berupa rentang bulan ditulis sebagaimana publikasi SELMA, bukan tanggal perkiraan.
        </Notice>

        <div className="relative max-w-[900px] mx-auto my-6 sm:my-8">
          {/* Vertical center line on md+, left-aligned on mobile/sm */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-3 md:left-1/2 md:-translate-x-1/2 w-1 bg-[#b7d6df]"
          />

          {timelineEvents.map((event, index) => {
            const isEven = index % 2 === 1;
            return (
              <div
                key={`${event.time}-${event.title}`}
                className={`relative w-full pl-10 pb-5 pt-2.5 md:w-1/2 ${
                  isEven
                    ? "md:ml-[50%] md:pl-8 md:pr-0 md:pt-3 md:pb-6"
                    : "md:pr-8 md:pl-0 md:pt-3 md:pb-6"
                }`}
              >
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 w-[18px] h-[18px] rounded-full bg-gold border-4 border-white shadow-[0_0_0_2px_#176b87] left-[3px] ${
                    isEven ? "md:left-[-9px] md:right-auto" : "md:left-auto md:right-[-9px]"
                  }`}
                />

                <div className="bg-white border border-[#e1e9ef] rounded-2xl p-4 sm:p-[18px] shadow-[0_8px_25px_#102a430b]">
                  <time className="font-extrabold text-ub-blue text-xs sm:text-sm md:text-base block">
                    {event.time}
                  </time>
                  <h3 className="mt-1 mb-2 text-navy font-bold text-base sm:text-lg">
                    {event.title}
                  </h3>
                  {event.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="my-1.5 text-sm sm:text-base">
                      {paragraph}
                    </p>
                  ))}
                  {event.link &&
                    (event.link.external ? (
                      <a
                        href={event.link.href}
                        className="inline-block mt-1 text-sm sm:text-base underline hover:opacity-80"
                      >
                        {event.link.label}
                      </a>
                    ) : (
                      <Link
                        href={event.link.href}
                        className="inline-block mt-1 text-sm sm:text-base underline hover:opacity-80"
                      >
                        {event.link.label}
                      </Link>
                    ))}
                </div>
              </div>
            );
          })}
        </div>

        <RefsBox
          title="Sumber"
          items={[
            { label: "SNPMB – Jadwal Penting 2027", href: "https://snpmb.id/jadwal-penting" },
            { label: "SELMA UB – SMUB Prestasi", href: "https://selma.ub.ac.id/smub-prestasi/" },
            { label: "SELMA UB – SMUB Rapor", href: "https://selma.ub.ac.id/smub-nilai-rapor/" },
            { label: "SELMA UB – SMPD", href: "https://selma.ub.ac.id/smpd/" },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}
