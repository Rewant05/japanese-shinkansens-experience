import HeroTrainAnimation from "@/components/HeroTrainAnimation";
import RouteTimeline from "@/components/RouteTimeline";
import FleetShowcase from "@/components/FleetShowcase";
import SpeedExperience from "@/components/SpeedExperience";
import TicketPlans from "@/components/TicketPlans";
import SafetySection from "@/components/SafetySection";
import { CTABanner } from "@/components/SectionHeading";

export default function HomePage() {
  return (
    <>
      <HeroTrainAnimation />
      <div className="section-divider" />
      <RouteTimeline />
      <div className="section-divider" />
      <FleetShowcase />
      <div className="section-divider" />
      <SpeedExperience />
      <div className="section-divider" />
      <SafetySection />
      <div className="section-divider" />
      <TicketPlans />
      <div className="section-divider" />
      <CTABanner />
    </>
  );
}
