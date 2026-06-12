"use client";

import dynamic from "next/dynamic";
import ExperienceGate from "@/components/ExperienceGate";

// Dynamically import all sections to avoid SSR conflicts with Canvas/Three.js and optimize bundle size
const Hero = dynamic(() => import("@/components/Hero"), { ssr: false });
const AboutUniverse = dynamic(() => import("@/components/AboutUniverse"), { ssr: false });
const MissionControl = dynamic(() => import("@/components/MissionControl"), { ssr: false });
const GalaxyShowcase = dynamic(() => import("@/components/GalaxyShowcase"), { ssr: false });
const TechnologyLab = dynamic(() => import("@/components/TechnologyLab"), { ssr: false });
const SolarSystem = dynamic(() => import("@/components/SolarSystem"), { ssr: false });
const TimelineJourney = dynamic(() => import("@/components/TimelineJourney"), { ssr: false });
const StatsCommandCenter = dynamic(() => import("@/components/StatsCommandCenter"), { ssr: false });
const ExperienceGallery = dynamic(() => import("@/components/ExperienceGallery"), { ssr: false });
const Crew = dynamic(() => import("@/components/Crew"), { ssr: false });
const Testimonials = dynamic(() => import("@/components/Testimonials"), { ssr: false });
const SpaceAcademy = dynamic(() => import("@/components/SpaceAcademy"), { ssr: false });
const BlogArchive = dynamic(() => import("@/components/BlogArchive"), { ssr: false });
const ContactStation = dynamic(() => import("@/components/ContactStation"), { ssr: false });
const FooterUniverse = dynamic(() => import("@/components/FooterUniverse"), { ssr: false });
const EasterEggs = dynamic(() => import("@/components/EasterEggs"), { ssr: false });

export default function Home() {
  return (
    <ExperienceGate>
      <Hero />
      <AboutUniverse />
      <MissionControl />
      <GalaxyShowcase />
      <TechnologyLab />
      <SolarSystem />
      <TimelineJourney />
      <StatsCommandCenter />
      <ExperienceGallery />
      <Crew />
      <Testimonials />
      <SpaceAcademy />
      <BlogArchive />
      <ContactStation />
      <FooterUniverse />
      <EasterEggs />
    </ExperienceGate>
  );
}
