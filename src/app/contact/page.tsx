import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { ContactConsole } from "@/components/contact/ContactConsole";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Nourredine Hamed (NOURY) — Email, LinkedIn, GitHub, and Tunisia location for engineering and creative collaborations.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-24 space-y-12">
      <SectionHeader
        code="04"
        eyebrow="Direct Channels"
        title="LET'S"
        italicWord="CONNECT."
        description="Open for software engineering, IoT & cloud roles, freelance collaborations, and video editing partnerships."
        rightSlot={<AvailabilityBadge compact />}
      />

      <ContactConsole />
    </div>
  );
}
