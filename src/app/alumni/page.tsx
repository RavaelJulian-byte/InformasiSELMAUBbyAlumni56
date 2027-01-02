import type { Metadata } from "next";
import { AlumniDirectory } from "@/components/AlumniDirectory";

export const metadata: Metadata = {
  title: "Alumni SMASA di UB",
  description:
    "Daftar alumni SMA Negeri 1 Ngawi yang sedang menempuh pendidikan di Universitas Brawijaya.",
};

export default function AlumniPage() {
  return <AlumniDirectory />;
}
