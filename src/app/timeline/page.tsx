import type { Metadata } from "next";
import { TimelineClient } from "@/components/TimelineClient";

export const metadata: Metadata = {
  title: "Timeline",
  description: "Panduan informasi penerimaan mahasiswa baru Universitas Brawijaya.",
};

export default function TimelinePage() {
  return <TimelineClient />;
}
