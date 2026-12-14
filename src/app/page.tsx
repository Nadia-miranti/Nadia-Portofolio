import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { PostcardFooter } from "@/components/PostcardFooter";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";

export default function HomePage() {
  return (
    <div className="relative flex min-h-dvh flex-col">
      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
      </main>

      <PostcardFooter />
    </div>
  );
}
