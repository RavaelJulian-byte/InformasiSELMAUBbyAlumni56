import type { Metadata } from "next";
import { AlumniDirectory } from "@/components/AlumniDirectory";

export const metadata: Metadata = {
  title: "Alumni SMASA di UB",
  description:
    "Daftar alumni SMA Negeri 1 Ngawi yang sedang menempuh pendidikan di Universitas Brawijaya.",
};

export default function AlumniPage() {
  return (
    <>
      <AlumniDirectory />

      <footer className="bg-[linear-gradient(135deg,#0f1c3f_0%,#2b175c_100%)] text-white text-center px-4 pt-10 pb-24 sm:px-6 sm:py-10 mt-12 border-t-2 border-navy">
        <div className="max-w-[1120px] mx-auto">
          <p className="font-bold text-base sm:text-lg m-0">Sampai ketemu di Malang</p>
          <p className="text-xs sm:text-sm font-semibold text-[#e2d9ff] mt-2 mb-1">
            Alumni SMA Negeri 1 Ngawi Angkatan 56
          </p>
          <p className="text-xs text-[#cbd8e6] m-0">
            Website informasi independen. Bukan situs resmi Universitas Brawijaya atau SNPMB.
          </p>
        </div>
      </footer>
    </>
  );
}
