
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
import { Footer } from "@/components/Footer";
import { VisitorTracker } from "@/components/VisitorTracker";

export default function Mainpage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground transition-colors duration-300">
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
      <Footer />
    </div>
  );
}
