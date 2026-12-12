
import { Navigation } from "@/components/Navigation";
import { FirstSection } from "@/components/FirstSection";
import { ResearchInterests } from "@/components/ResearchInterests";
import { Experience } from "@/components/Experience";
import { Publications } from "@/components/Publications";
import { Projects } from "@/components/Projects";
import { Awards } from "@/components/Awards";
import { ProfessionalService } from "@/components/ProfessionalService";
import { NewsSection } from "@/components/NewsSection";
import { Contact } from "@/components/Contact";
import { VisitorMap } from "@/components/VisitorMap";
import { Footer } from "@/components/Footer";

// New visitor tracker
import { VisitorTracker } from "@/components/VisitorTracker";

export default function Mainpage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground transition-colors duration-300">

      {/* Automatic visitor tracking */}
      <VisitorTracker />

      <Navigation />
      <FirstSection />
      <ResearchInterests />
      <Experience />
      <Publications />
      <Projects />
      <Awards />
      <ProfessionalService />
      <NewsSection />
      <Contact />
      <VisitorMap />
      <Footer />
    </div>
  );
}
