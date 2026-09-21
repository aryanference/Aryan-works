import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import About from "@/components/sections/About";
import ExperiencePipeline from "@/components/sections/ExperiencePipeline";
import FollowUpWorkflow from "@/components/sections/FollowUpWorkflow";
import AchievementsKanban from "@/components/sections/AchievementsKanban";
import QASection from "@/components/sections/QASection";
import GrowthDashboard from "@/components/sections/GrowthDashboard";
import MidCTA from "@/components/sections/MidCTA";
import DarkPhilosophy from "@/components/sections/DarkPhilosophy";
import DarkCapabilityGrid from "@/components/sections/DarkCapabilityGrid";
import SignalsList from "@/components/sections/SignalsList";
import ToolsRow from "@/components/sections/ToolsRow";
import HowIWorkPanel from "@/components/sections/HowIWorkPanel";
import ScaleMetrics from "@/components/sections/ScaleMetrics";
import Timeline from "@/components/sections/Timeline";
import ContactFooterCTA from "@/components/sections/ContactFooterCTA";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <ExperiencePipeline />
        <FollowUpWorkflow />
        <AchievementsKanban />
        <QASection />
        <GrowthDashboard />
        <MidCTA />
        <DarkPhilosophy />
        <DarkCapabilityGrid />
        <SignalsList />
        <ToolsRow />
        <HowIWorkPanel />
        {/* 4.16 — deliberate white breathing space (rhythm break) */}
        <div aria-hidden="true" className="h-48 bg-white sm:h-64 lg:h-80" />
        <ScaleMetrics />
        <Timeline />
        <ContactFooterCTA />
      </main>
      <Footer />
    </>
  );
}
