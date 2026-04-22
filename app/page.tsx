import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import ProjectSection from "@/components/home/ProjectSection";

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50">
      <HeroSection />
      <AboutSection />
      <ProjectSection />
    </main>
  );
}