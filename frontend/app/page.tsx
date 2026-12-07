
"use client";

import Hero from "@/components/home/Hero";
import PreHero from "@/components/home/PreHero";
import Purpose from "@/components/home/Purpose";
import Values from "@/components/home/Values";
import Philosophy from "@/components/home/Philosophy";
import Stats from "@/components/home/Stats";
import SponsorshipPage from "@/components/home/Sponsorship";
import VideoSection from "@/components/home/VideoSection";

export default function Home() {
  return (
    <main className=" overflow-hidden space-y-[15px]">
      <PreHero />
      <Stats />
      <VideoSection />
      <Hero />
      <Purpose />
      <Philosophy />
      <Values />
      <SponsorshipPage/>
      {/* <Promise /> */}
    </main>
  );
}

