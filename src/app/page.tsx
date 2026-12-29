import React from "react";
import { HeroScene } from "@/components/HeroScene";
import { SalonInteractive } from "@/components/SalonInteractive";
import { ConceptGallery } from "@/components/ConceptGallery";
import { ServicesSection } from "@/components/ServicesSection";
import { EnquiryStory } from "@/components/EnquiryStory";
import {
  ClosingCtaSection,
  HowWeWorkSection,
  QuestionsSection,
} from "@/components/HomeLowerSections";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <>
      <main id="main-content">
        <HeroScene />
        <SalonInteractive />
        <ConceptGallery />
        <ServicesSection />
        <EnquiryStory />
        <HowWeWorkSection />
        <QuestionsSection />
        <ClosingCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
